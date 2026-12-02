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

  const chip = (_on: boolean) => 'tab -mb-px whitespace-nowrap'

  const filtered = kind !== 'all' || side !== 'all' || q

  return (
    <div>
      <div className="sticky top-14 z-20 -mx-5 mb-10 flex flex-wrap items-end gap-x-6 gap-y-3 border-b border-rule bg-ivory/95 px-5 pt-2 font-serif backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-16 lg:px-16">
        {kinds.length > 1 && (
          <div className="scroll-x min-w-0 flex-1 auto-cols-max gap-6" role="group" aria-label="Filter by type">
            <button className={chip(kind === 'all')} onClick={() => setKind('all')} aria-pressed={kind === 'all'}>All</button>
            {kinds.map((k) => (
              <button key={k.value} className={chip(kind === k.value)} onClick={() => setKind(k.value)} aria-pressed={kind === k.value}>
                {k.plural}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-4 pb-2 text-[0.92rem]">
          {advanced && <label className="flex min-w-[200px] flex-1 items-center gap-2 border border-rule bg-panel px-3 py-1.5 sm:max-w-xs">
            <Icon.search size={15} className="text-ink-soft" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter…" className="w-full bg-transparent outline-none" aria-label="Filter the library" />
          </label>}
          {showSideFilter && (
            <div className="flex gap-4" role="group" aria-label="Path">
              {[{value: 'all', short: 'Everything'}, ...SIDES].map((s) => (
                <button key={s.value} onClick={() => setSide(s.value)} aria-pressed={side === s.value}
                  className={`transition ${side === s.value ? 'text-ink underline underline-offset-4' : 'text-ink-soft hover:text-cobalt'}`}>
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
            {advanced && <div className="hidden gap-1 sm:flex">
              {(['grid', 'list'] as const).map((v) => (
                <button key={v} onClick={() => setView(v)} aria-pressed={view === v}
                  className={`px-1.5 capitalize transition ${view === v ? 'text-ink underline underline-offset-4' : 'text-ink-soft hover:text-cobalt'}`}>
                  {v}
                </button>
              ))}
            </div>}
          </div>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="rounded-[2px] border border-dashed border-stone p-12 text-center text-ink-soft">
          Nothing here yet. New things are added all the time.
        </div>
      ) : view === 'grid' ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((i) => (
            <ItemCard key={i._id} item={i} />
          ))}
        </div>
      ) : (
        <div className="border-t border-rule">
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
    <header className="mb-8 animate-rise">
      {eyebrow && <p className="eyebrow mb-2 text-oxblood">{eyebrow}</p>}
      <h1 className="text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.06]">{title}</h1>
      {line && <p className="mt-2.5 max-w-[60ch] text-[1.05rem] leading-relaxed text-ink-soft">{line}</p>}
    </header>
  )
}
