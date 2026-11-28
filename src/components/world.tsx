/* eslint-disable @next/next/no-img-element */
import type {ItemSummary, Settings} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {ItemCard, ItemRow, SectionHead} from './cards'

type Section = {title: string; kinds: string[]; style?: 'grid' | 'large' | 'rows' | 'strip'; href?: string; empty?: string}

export function World({
  side,
  items,
  card,
  sections,
  tone,
}: {
  side: 'systems' | 'care'
  items: ItemSummary[]
  card?: Settings['systemsCard']
  sections: Section[]
  tone: 'dark' | 'light'
}) {
  const mine = items.filter((i) => i.side === side)
  const img = imageUrl(card?.image, 1400)
  const dark = tone === 'dark'
  return (
    <div className="mx-auto max-w-[1240px]">
      <header
        className={`relative isolate overflow-hidden rounded-[24px] ${dark ? 'bg-oxblood text-cream' : 'border border-line bg-sand'}`}
      >
        {img && (
          <img src={img} alt="" className="h-44 w-full object-cover animate-fade sm:absolute sm:inset-y-0 sm:right-0 sm:-z-10 sm:h-full sm:w-1/2 sm:opacity-90 sm:[mask-image:linear-gradient(to_right,transparent,black_45%)]" />
        )}
        <div className="px-7 py-9 sm:px-12 sm:py-16">
        <p className={`eyebrow animate-rise ${dark ? 'text-cream/75' : 'text-ink-soft'}`}>{card?.eyebrow}</p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[1.0] animate-rise [animation-delay:150ms]">{card?.headline}</h1>
        {card?.line && <p className={`mt-4 max-w-[40ch] font-serif text-[1.45rem] italic animate-rise [animation-delay:450ms] ${dark ? 'text-cream/85' : 'text-ink-soft'}`}>{card.line}</p>}
        </div>
      </header>

      {sections.map((s) => {
        const list = mine.filter((i) => s.kinds.includes(i.kind))
        if (!list.length && !s.empty) return null
        return (
          <section key={s.title} className="mt-14 animate-rise">
            <SectionHead title={s.title} href={list.length ? s.href : undefined} />
            {!list.length ? (
              <p className="rounded-2xl border border-dashed border-stone p-8 text-ink-soft">{s.empty}</p>
            ) : s.style === 'rows' ? (
              <div className="border-t border-line">{list.map((i) => <ItemRow key={i._id} item={i} />)}</div>
            ) : s.style === 'strip' ? (
              <div className="scroll-x auto-cols-[minmax(240px,72%)] gap-4 pb-2 sm:auto-cols-[minmax(260px,32%)] lg:auto-cols-[minmax(260px,24%)]">
                {list.map((i) => <ItemCard key={i._id} item={i} size="sm" />)}
              </div>
            ) : s.style === 'large' ? (
              <div className="grid gap-4 md:grid-cols-2">{list.map((i) => <ItemCard key={i._id} item={i} size="lg" />)}</div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((i) => <ItemCard key={i._id} item={i} />)}</div>
            )}
          </section>
        )
      })}
    </div>
  )
}
