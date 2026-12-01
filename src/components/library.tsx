'use client'

import {useMemo, useState} from 'react'
import type {ItemSummary} from '@/lib/content'
import {KINDS, SIDES} from '@/lib/taxonomy'
import {ItemCard, ItemRow} from './cards'
import {Icon} from './icons'

type Props = {items: ItemSummary[]; presetKinds?: string[]; showSideFilter?: boolean; advanced?: boolean}

export function Library({items, presetKinds, showSideFilter = false, advanced = false}: Props) {
  const [kind, setKind] = useState<string>('all')
  const [side, setSide] = useState<string>('all')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<'relevant' | 'newest' | 'az'>('relevant')
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const pool = presetKinds ? items.filter((i) => presetKinds.includes(i.kind)) : items
  // Only offer filters for kinds that actually have something in them.
  const kinds = KINDS.filter((k) => pool.some((i) => i.kind === k.value))

  const shown = useMemo(() => {
    let r = pool
    if (kind !== 'all') r = r.filter((i) => i.kind === kind)
    if (side !== 'all') r = r.filter((i) => i.side === side)
    if (q.trim()) {
      const w = q.toLowerCase()
      r = r.filter((i) => [i.title, i.summary, ...(i.tags ?? [])].join(' ').toLowerCase().includes(w))
    }
    if (sort === 'newest') r = [...r].sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
    if (sort === 'az') r = [...r].sort((a, b) => a.title.localeCompare(b.title))
    return r
  }, [pool, kind, side, q, sort])

  const chip = (on: boolean) =>
    `whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.82rem] transition ${on ? 'bg-cobalt text-white' : 'border border-stone text-ink-soft hover:border-cobalt/40 hover:text-cobalt'}`

  const filtered = kind !== 'all' || side !== 'all' || q

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 mb-8 flex flex-wrap items-center gap-3 bg-cream/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        {kinds.length > 1 && (
          <div className="scroll-x min-w-0 flex-1 auto-cols-max gap-2" role="group" aria-label="Filter by type">
            <button className={chip(kind === 'all')} onClick={() => setKind('all')} aria-pressed={kind === 'all'}>All</button>
            {kinds.map((k) => (
              <button key={k.value} className={chip(kind === k.value)} onClick={() => setKind(k.value)} aria-pressed={kind === k.value}>
                {k.plural}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-3 text-sm">
          {advanced && <label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-full border border-stone bg-paper px-3.5 py-1.5 sm:max-w-xs">
            <Icon.search size={15} className="text-ink-soft" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter…" className="w-full bg-transparent outline-none" aria-label="Filter the library" />
          </label>}
          {showSideFilter && (
            <div className="flex rounded-full border border-stone p-0.5" role="group" aria-label="Side of the suite">
              {[{value: 'all', short: 'Everything'}, ...SIDES].map((s) => (
                <button key={s.value} onClick={() => setSide(s.value)} aria-pressed={side === s.value}
                  className={`rounded-full px-3 py-1 transition ${side === s.value ? 'bg-cobalt text-white' : 'text-ink-soft hover:text-cobalt'}`}>
                  {s.short}
                </button>
              ))}
            </div>
          )}
          {advanced && <span className="text-ink-soft">{shown.length} {shown.length === 1 ? 'result' : 'results'}</span>}
          {filtered && (
            <button onClick={() => { setKind('all'); setSide('all'); setQ('') }} className="text-cobalt underline underline-offset-2 hover:text-oxblood">
              Clear
            </button>
          )}
          <div className="ml-auto flex items-center gap-2">
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-full border border-transparent bg-transparent px-2 py-1.5 text-ink-soft outline-none hover:border-stone" aria-label="Sort">
              <option value="relevant">Most relevant</option>
              <option value="newest">Newest</option>
              <option value="az">A–Z</option>
            </select>
            {advanced && <div className="hidden rounded-full border border-stone p-0.5 sm:flex">
              {(['grid', 'list'] as const).map((v) => (
                <button key={v} onClick={() => setView(v)} aria-pressed={view === v}
                  className={`rounded-full px-3 py-1 capitalize transition ${view === v ? 'bg-cobalt text-white' : 'text-ink-soft hover:text-cobalt'}`}>
                  {v}
                </button>
              ))}
            </div>}
          </div>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone p-12 text-center text-ink-soft">
          Nothing here yet. New things are added all the time.
        </div>
      ) : view === 'grid' ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((i) => (
            <ItemCard key={i._id} item={i} />
          ))}
        </div>
      ) : (
        <div className="border-t border-line">
          {shown.map((i) => (
            <ItemRow key={i._id} item={i} />
          ))}
        </div>
      )}
    </div>
  )
}

export function PageHead({eyebrow, title, line}: {eyebrow?: string; title: string; line?: string}) {
  return (
    <header className="mb-10 border-b border-line pb-8 animate-rise">
      {eyebrow && <p className="eyebrow mb-3 text-ink-soft">{eyebrow}</p>}
      <h1 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-light leading-[1.04]">{title}</h1>
      {line && <p className="mt-2.5 max-w-[58ch] font-serif text-[1.05rem] italic text-ink-soft">{line}</p>}
    </header>
  )
}
