'use client'

import {useRouter} from 'next/navigation'
import {useEffect, useMemo, useRef, useState} from 'react'
import {Icon} from './icons'
import {kindLabel, statusLabel} from '@/lib/taxonomy'

export type SearchEntry = {id: string; slug: string; title: string; kind: string; side: string; summary?: string; tags?: string[]; status?: string}

const SUGGEST = ['service requests', 'parking', 'renewals', 'community', 'gatherings']

function score(e: SearchEntry, q: string) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const hay = {
    title: e.title.toLowerCase(),
    kind: kindLabel(e.kind).toLowerCase(),
    rest: [e.summary, ...(e.tags ?? [])].join(' ').toLowerCase(),
  }
  let s = 0
  for (const w of words) {
    if (hay.title.startsWith(w)) s += 6
    else if (hay.title.includes(w)) s += 4
    else if (hay.kind.includes(w)) s += 3
    else if (hay.rest.includes(w)) s += 1
    else return 0
  }
  return s
}

export function SearchPalette({open, onClose, index}: {open: boolean; onClose: () => void; index: SearchEntry[]}) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQ('')
      setActive(0)
      setTimeout(() => input.current?.focus(), 10)
    }
  }, [open])

  const results = useMemo(() => {
    if (!q.trim()) return index.slice(0, 6)
    return index
      .map((e) => [e, score(e, q)] as const)
      .filter(([, s]) => s > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([e]) => e)
  }, [q, index])

  if (!open) return null
  const go = (e: SearchEntry) => {
    onClose()
    router.push(`/library/${e.slug}`)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search the suite">
      <div className="absolute inset-0 bg-ink/35 backdrop-blur-[2px] animate-fade" onClick={onClose} />
      <div className="relative w-full max-w-xl overflow-hidden rounded-[2px] border border-rule bg-panel shadow-lift animate-sheet">
        <div className="flex items-center gap-3 border-b border-rule px-5">
          <Icon.search className="text-ink-soft" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, results.length - 1))
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              }
              if (e.key === 'Enter' && results[active]) go(results[active])
            }}
            placeholder="Search systems, tools, templates, case studies…"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-ink-soft/70"
            aria-label="Search"
            role="combobox"
            aria-expanded
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${results[active].id}` : undefined}
          />
          <kbd className="rounded border border-stone px-1.5 py-0.5 text-[0.7rem] text-ink-soft">esc</kbd>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {!q.trim() && <li className="eyebrow px-3 pb-1 pt-2 text-ink-soft">Recently added</li>}
          {results.map((e, i) => (
            <li key={e.id} id={`sr-${e.id}`} role="option" aria-selected={i === active}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => go(e)}
                className={`flex w-full items-center gap-4 rounded-[2px] px-3 py-2.5 text-left transition ${i === active ? 'bg-cobalt/[0.07] ring-1 ring-cobalt/20' : ''}`}
              >
                <span className="w-24 shrink-0 text-[0.68rem] uppercase tracking-[0.14em] text-oxblood">{kindLabel(e.kind)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-lg leading-tight">{e.title}</span>
                  {e.summary && <span className="block truncate text-[0.82rem] text-ink-soft">{e.summary}</span>}
                </span>
                {e.status && e.status !== 'live' && <span className="pill bg-cobalt/10 text-cobalt">{statusLabel(e.status)}</span>}
              </button>
            </li>
          ))}
          {q.trim() && results.length === 0 && (
            <li className="px-3 py-8 text-center text-ink-soft">
              Nothing for “{q}” yet.
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {SUGGEST.map((s) => (
                  <button key={s} onClick={() => setQ(s)} className="pill border border-stone text-ink-soft hover:bg-sand">
                    {s}
                  </button>
                ))}
              </div>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
