import Link from 'next/link'
import type {ItemSummary} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {KINDS, kindLabel, statusLabel} from '@/lib/taxonomy'
import {SaveButton} from './save'
import {Icon} from './icons'

export function StatusPill({status, className = ''}: {status?: string; className?: string}) {
  if (!status || status === 'live') return null
  const loud = status === 'beta'
  return (
    <span className={`pill ${loud ? 'bg-cobalt text-white' : 'text-cobalt ring-1 ring-cobalt/30'} ${className}`}>{statusLabel(status)}</span>
  )
}

const href = (i: ItemSummary) => `/library/${i.slug}`
const verb = (kind: string, status?: string) => {
  if (status === 'inDevelopment' || status === 'comingSoon') return 'Follow along'
  const v = KINDS.find((k) => k.value === kind)?.verb
  return v === 'Read' || !v ? 'Read more' : v === 'Watch' ? 'Watch' : `${v} it`
}

/** One card system, with variants by content type. */
export function ItemCard({item, size = 'md', priority = false}: {item: ItemSummary; size?: 'sm' | 'md' | 'lg'; priority?: boolean}) {
  const img = imageUrl(item.cover, size === 'lg' ? 1400 : 800)
  const tall = size === 'lg'
  const h = item.highlights?.[0]

  // Visual area, chosen by what the item has.
  let visual: React.ReactNode
  let visualIsSummary = false
  if (img) {
    visual = (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={img}
        alt={item.cover?.alt || ''}
        loading={priority ? 'eager' : 'lazy'}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
      />
    )
  } else if (item.kind === 'caseStudy' && h) {
    visual = (
      <div className="flex h-full flex-col justify-end bg-blush p-5 text-oxblood">
        <span className="font-serif text-[clamp(2rem,3vw,2.7rem)] font-light leading-none">{h.value}</span>
        <span className="mt-1.5 max-w-[26ch] text-[0.76rem] leading-snug text-ink-soft">{h.label}</span>
      </div>
    )
  } else if (item.kind === 'tool' || item.kind === 'build') {
    visual = (
      <div className="relative flex h-full items-center justify-center overflow-hidden bg-sand">
        <span className="font-serif text-[1.05rem] text-ink-soft">
          {item.status === 'beta' || item.status === 'live' ? 'Ready to use' : 'In the works'}
        </span>
      </div>
    )
  } else {
    visualIsSummary = true
    visual = (
      <div className="flex h-full flex-col justify-between bg-blush p-5">
        <span className="font-serif text-4xl leading-none text-oxblood/70">“</span>
        <span className="line-clamp-3 font-serif text-[1.05rem] leading-snug text-ink">{item.summary || item.title}</span>
      </div>
    )
  }

  return (
    <Link href={href(item)} className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden ${tall ? 'aspect-[16/8]' : 'aspect-[16/9]'}`}>
        {visual}
        <SaveButton id={item._id} title={item.title} className="absolute right-3 top-3 opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100 aria-pressed:opacity-100 [@media(hover:none)]:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4 font-serif">
        <p className="text-[0.88rem] text-ink-soft">
          {kindLabel(item.kind)}
          {item.status && item.status !== 'live' && <span className="text-cobalt"> · {statusLabel(item.status)}</span>}
        </p>
        <h3 className={`mt-1 leading-[1.2] transition group-hover:text-oxblood ${tall ? 'text-[1.3rem]' : 'text-[1.12rem]'}`}>{item.title}</h3>
        {size !== 'sm' && item.summary && !visualIsSummary && (
          <p className="mt-2 line-clamp-3 text-[0.92rem] leading-relaxed text-ink-soft max-sm:line-clamp-2">{item.summary}</p>
        )}
        {item.access === 'paid' && item.price && <p className="mt-2 text-sm text-oxblood">{item.price}</p>}
        <span className="more mt-auto pt-5 text-[0.95rem]">{verb(item.kind, item.status)}</span>
      </div>
    </Link>
  )
}

/** Compact row, used in lists and "related". */
export function ItemRow({item}: {item: ItemSummary}) {
  return (
    <Link href={href(item)} className="group flex items-center gap-4 border-b border-rule py-4 font-serif">
      <span className="w-28 shrink-0 text-[0.88rem] text-ink-soft">{kindLabel(item.kind)}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-serif text-[1.05rem] leading-tight group-hover:text-oxblood">{item.title}</span>
        {item.summary && <span className="mt-0.5 block truncate text-sm text-ink-soft">{item.summary}</span>}
      </span>
      <StatusPill status={item.status} />
      <Icon.arrow size={16} className="text-ink-soft transition group-hover:translate-x-1 group-hover:text-cobalt" />
    </Link>
  )
}

export function SectionHead({title, href: link, linkLabel = 'View all', eyebrow}: {title: string; href?: string; linkLabel?: string; eyebrow?: string}) {
  return (
    <div className="mb-6 flex items-end gap-6">
      <div>
        {eyebrow && <p className="eyebrow mb-2 text-ink-soft">{eyebrow}</p>}
        <h2 className="text-[clamp(1.3rem,1.9vw,1.7rem)]">{title}</h2>
      </div>
      <span className="mb-3 hidden h-px flex-1 bg-rule sm:block" />
      {link && (
        <Link href={link} className="more mb-1 ml-auto text-[0.95rem] sm:ml-0">
          {linkLabel}
        </Link>
      )}
    </div>
  )
}
