import type {ItemSummary, Settings} from '@/lib/content'
import {ItemCard, SectionHead} from './cards'

type Card = Settings['systemsCard']
type Group = {title: string; items: ItemSummary[]; href?: string}

/** One page per path: a short heading, then the work as cards. */
export function PathPage({card, groups, empty}: {card?: Card; groups: Group[]; empty?: string}) {
  const shown = groups.filter((g) => g.items.length)
  return (
    <div className="mx-auto max-w-[1080px]">
      <header className="mb-10 flex max-w-[640px] flex-col gap-2 animate-rise">
        {card?.eyebrow && <p className="eyebrow text-oxblood">{card.eyebrow}</p>}
        <h1 className="text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.08]">{card?.headline}</h1>
        {card?.line && <p className="max-w-[62ch] text-[0.98rem] leading-relaxed text-ink-soft">{card.line}</p>}
      </header>
      {!shown.length && empty && <p className="rounded-[2px] border border-dashed border-stone p-8 text-ink-soft">{empty}</p>}
      {shown.map((g, n) => (
        <section key={g.title} className={n ? 'mt-16' : ''}>
          {shown.length > 1 && <SectionHead title={g.title} href={g.href} />}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {g.items.map((i) => <ItemCard key={i._id} item={i} />)}
          </div>
        </section>
      ))}
    </div>
  )
}

const live = (i: ItemSummary) => i.status === 'live' || i.status === 'beta'
/** Finished work first, then what's in the works. */
export const readyFirst = (list: ItemSummary[]) => [...list.filter(live), ...list.filter((i) => !live(i))]
