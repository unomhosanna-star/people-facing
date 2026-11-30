import Link from 'next/link'
import type {ItemSummary} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {hrefFor, kindLabel, statusLabel, topicLabel} from '@/lib/taxonomy'

export function Eyebrow({children, className = ''}: {children: React.ReactNode; className?: string}) {
  return <p className={`eyebrow text-oxblood ${className}`}>{children}</p>
}

export function SectionHead({eyebrow, title, italic, href, linkLabel}: {eyebrow: string; title: string; italic?: string; href?: string; linkLabel?: string}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow className="mb-3.5">{eyebrow}</Eyebrow>
        <h2 className="display text-[clamp(2.4rem,4.2vw,3.3rem)] leading-[1.05]">
          {title} {italic && <i>{italic}</i>}
        </h2>
      </div>
      {href && (
        <Link href={href} className="text-[0.95rem] text-oxblood hover:text-oxblood-deep">
          {linkLabel ?? 'View all'} →
        </Link>
      )}
    </div>
  )
}

const label = (i: ItemSummary) =>
  i.format === 'service' ? 'For teams' : i.format === 'digital' ? kindLabel(i.kind) : i.kind === 'product' ? 'Care kit' : kindLabel(i.kind)

const priceLine = (i: ItemSummary) => (i.status && i.status !== 'live' ? statusLabel(i.status) : i.price || '')

/** Shop card: tall photo, label and price, name, one line. */
export function ProductCard({item, priority = false}: {item: ItemSummary; priority?: boolean}) {
  const img = imageUrl(item.cover, 900)
  return (
    <Link href={hrefFor(item)} className="group flex flex-col gap-3.5 text-ink">
      <div className="overflow-hidden rounded-[16px] bg-sand">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={item.cover?.alt || ''}
            loading={priority ? 'eager' : 'lazy'}
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center p-10">
            <span className="font-serif text-[1.4rem] italic text-oxblood">{item.title}</span>
          </div>
        )}
      </div>
      <div className="flex justify-between gap-3">
        <span className="eyebrow text-oxblood">{label(item)}</span>
        <span className="text-[0.9rem] text-ink-soft">{priceLine(item)}</span>
      </div>
      <span className="font-serif text-[1.6rem] leading-[1.15]">{item.title}</span>
      {item.summary && <span className="text-[0.95rem] leading-relaxed text-ink-soft">{item.summary}</span>}
    </Link>
  )
}

/** Journal card: a rule, a label, a title, one line. Quiet, like a magazine index. */
export function JournalCard({item}: {item: ItemSummary}) {
  const meta = [kindLabel(item.kind), topicLabel(item.topic)].filter(Boolean).join(' · ')
  return (
    <Link href={hrefFor(item)} className="group flex flex-col gap-3 border-t border-ink pt-5 text-ink">
      <span className="eyebrow text-ink-soft">{meta}</span>
      <span className="font-serif text-[1.75rem] leading-[1.15] group-hover:text-oxblood">{item.title}</span>
      {item.summary && <span className="text-[0.95rem] leading-relaxed text-ink-soft">{item.summary}</span>}
    </Link>
  )
}
