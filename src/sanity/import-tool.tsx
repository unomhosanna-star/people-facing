'use client'
/* eslint-disable @typescript-eslint/no-explicit-any */
import {useState} from 'react'
import {definePlugin, useClient} from 'sanity'
import {Button, Card, Heading, Text} from '@sanity/ui'
import seed from '../content/seed.json'

/**
 * One-time helper: copies the launch content (case studies, essay, images, playbooks)
 * into the dashboard so it can be edited here. Safe to run again: it only creates
 * what isn't there yet, and never overwrites your edits.
 */
function ImportLaunch() {
  const client = useClient({apiVersion: '2025-10-01'})
  const [log, setLog] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const say = (m: string) => setLog((l) => [...l, m])

  const uploads = new Map<string, string>()
  async function upload(src: string, type: 'image' | 'file') {
    if (uploads.has(src)) return uploads.get(src)!
    const res = await fetch(src)
    if (!res.ok) throw new Error(`Could not load ${src}`)
    const blob = await res.blob()
    const asset = await client.assets.upload(type, blob, {filename: src.split('/').pop()})
    uploads.set(src, asset._id)
    return asset._id
  }

  // Walk a document and swap every built-in image / file path for an uploaded copy.
  async function materialize(node: any): Promise<any> {
    if (Array.isArray(node)) return Promise.all(node.map(materialize))
    if (node && typeof node === 'object') {
      if (node._seedSrc) {
        const {_seedSrc, ...rest} = node
        const id = await upload(_seedSrc, 'image')
        return {...rest, _type: 'image', asset: {_type: 'reference', _ref: id}}
      }
      if (node._type === 'download' && node.url?.startsWith('/files/')) {
        const id = await upload(node.url, 'file')
        const {url, ...rest} = node
        void url
        return {...rest, file: {_type: 'file', asset: {_type: 'reference', _ref: id}}}
      }
      const out: any = {}
      for (const [k, v] of Object.entries(node)) out[k] = await materialize(v)
      return out
    }
    return node
  }

  async function run() {
    setBusy(true)
    setLog([])
    try {
      const docs = [seed.settings, ...seed.items] as any[]
      const existing: string[] = await client.fetch('*[_id in $ids]._id', {ids: docs.map((d) => d._id)})
      for (const d of docs) {
        if (existing.includes(d._id)) {
          // Already here: only fill in fields that are new since the last import. Never overwrites.
          const current = await client.getDocument(d._id)
          const missing = Object.fromEntries(Object.entries(d).filter(([k]) => !k.startsWith('_') && current?.[k] === undefined))
          if (Object.keys(missing).length) {
            await client.patch(d._id).setIfMissing(await materialize(missing)).commit()
            say(`Added new fields to “${d.title ?? 'Site settings'}”: ${Object.keys(missing).join(', ')}`)
          } else {
            say(`Skipped “${d.title ?? 'Site settings'}” (already up to date)`)
          }
          continue
        }
        say(`Adding “${d.title ?? 'Site settings'}”…`)
        const doc = await materialize(d)
        await client.createIfNotExists(doc)
      }
      say('Done. Everything is now editable in the dashboard.')
    } catch (e: any) {
      say(`Something went wrong: ${e?.message ?? e}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{padding: 32, maxWidth: 720}}>
      <div style={{display: 'grid', gap: 20}}>
        <Heading>Import launch content</Heading>
        <Text muted>
          Copies the launch case studies, essay, Curbwyse demo, in-development items, images, playbook PDFs and home page text into
          this dashboard so you can edit them. Run it once. It never overwrites anything you’ve already changed.
        </Text>
        <div>
          <Button text={busy ? 'Importing…' : 'Import launch content'} tone="primary" onClick={run} disabled={busy} />
        </div>
        {log.length > 0 && (
          <Card padding={3} radius={2} tone="transparent" border>
            <pre style={{margin: 0, fontSize: 13, whiteSpace: 'pre-wrap'}}>{log.join('\n')}</pre>
          </Card>
        )}
      </div>
    </div>
  )
}

export const importTool = definePlugin({
  name: 'pf-import',
  tools: [{name: 'import', title: 'Import launch content', component: ImportLaunch}],
})
