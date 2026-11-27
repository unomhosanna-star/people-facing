'use client'

import Link from 'next/link'
import type {ItemSummary} from '@/lib/content'
import {useSaved} from './save'
import {ItemCard} from './cards'
import {Icon} from './icons'

export function SavedList({items}: {items: ItemSummary[]}) {
  const {saved} = useSaved()
  const list = saved.map((id) => items.find((i) => i._id === id)).filter(Boolean) as ItemSummary[]
  if (!list.length)
    return (
      <div className="rounded-2xl border border-dashed border-stone p-12 text-center">
        <Icon.bookmark size={28} className="mx-auto text-oxblood" />
        <p className="mx-auto mt-4 max-w-[40ch] font-serif text-2xl leading-snug">Nothing saved yet.</p>
        <p className="mt-2 text-ink-soft">Tap the bookmark on anything in the suite to keep it here.</p>
        <Link href="/library" className="btn btn-primary mt-6">Browse the Library <Icon.arrow size={15} /></Link>
      </div>
    )
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {list.map((i) => (
        <ItemCard key={i._id} item={i} />
      ))}
    </div>
  )
}
