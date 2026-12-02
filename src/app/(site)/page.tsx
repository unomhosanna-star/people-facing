/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import {getItems, getSettings} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {kindLabel} from '@/lib/taxonomy'
import {Greeting} from '@/components/greeting'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const hero = imageUrl(s.heroImage, 1600)
  const ready = (st?: string) => st === 'live' || st === 'beta'

  const paths = [
    {href: '/residential', label: s.navLabels?.residential || 'Residential', card: s.systemsCard, cta: 'Explore'},
    {href: '/gatherings', label: s.navLabels?.gatherings || 'Gatherings', card: s.careCard, cta: 'Explore'},
    {href: '/kits', label: s.navLabels?.kits || 'Kits', card: s.kitsCard, cta: 'Browse'},
  ]
  const reading = items.filter((i) => (i.kind === 'caseStudy' || i.kind === 'essay') && ready(i.status)).slice(0, 4)
  const stat = s.homeStat

  return (
    <div className="mx-auto max-w-[1080px]">
      {/* Welcome: a photo with a white panel resting on it */}
      <section className="relative animate-rise">
        {hero && <img src={hero} alt="" className="h-[300px] w-full object-cover sm:h-[380px]" />}
        <div className="relative -mt-24 ml-4 mr-4 max-w-[520px] bg-panel px-7 py-7 sm:-mt-32 sm:ml-10 sm:px-9 sm:py-8">
          <Greeting className="text-[0.95rem] text-ink-soft" />
          <h1 className="mt-1 text-[clamp(2rem,3.6vw,2.7rem)] leading-[1.05]">People Facing</h1>
          {s.eyebrow && <p className="mt-1 text-[1.05rem] text-oxblood">{s.eyebrow}</p>}
          {s.subline && <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{s.subline}</p>}
          <a href="#paths" className="more mt-5">Find your path</a>
        </div>
      </section>

      {/* The paths, as underlined tabs */}
      <nav id="paths" aria-label="Paths" className="mt-14 flex gap-8 border-b border-rule">
        {paths.map((p) => (
          <Link key={p.href} href={p.href} className="tab -mb-px">{p.label}</Link>
        ))}
      </nav>

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
        {/* Path cards: photo, then a panel that overlaps it */}
        <section aria-label="Where to start" className="grid items-start gap-x-6 gap-y-10 sm:grid-cols-3">
          {paths.map((p, n) => {
            const img = imageUrl(p.card?.image, 700)
            return (
              <Link key={p.href} href={p.href} className="group flex flex-col animate-rise" style={{animationDelay: `${120 + n * 80}ms`}}>
                {img ? (
                  <img src={img} alt="" className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <span className="aspect-[4/3] w-full bg-sand" />
                )}
                <span className="relative -mt-8 mr-3 flex flex-col gap-1.5 bg-panel px-5 pb-2 pt-5">
                  <span className="text-[0.92rem] text-ink-soft">{p.label}</span>
                  <span className="text-[1.12rem] leading-snug group-hover:text-oxblood">{p.card?.headline}</span>
                  <span className="more mt-3 text-[0.95rem]">{p.cta}</span>
                </span>
              </Link>
            )
          })}
        </section>

        {/* From the library, then one real result */}
        <aside className="flex flex-col gap-8">
          {reading.length > 0 && (
            <div className="flex flex-col">
              <p className="border-b border-rule pb-2 text-[1.05rem]">From the library</p>
              {reading.map((r) => (
                <Link key={r._id} href={`/library/${r.slug}`} className="group flex flex-col gap-0.5 border-b border-rule py-3">
                  <span className="text-[0.86rem] text-ink-soft">{kindLabel(r.kind)}</span>
                  <span className="text-[1rem] leading-snug group-hover:text-cobalt">{r.title}</span>
                </Link>
              ))}
              <Link href="/library" className="more mt-4 text-[0.95rem]">Browse the library</Link>
            </div>
          )}
          {stat?.value && (
            <Link href={stat.href || '/library'} className="flex flex-col gap-2 bg-oxblood px-6 py-7 text-cream">
              <span className="text-[2.4rem] font-light leading-none">{stat.value}</span>
              <span className="text-[0.98rem] leading-snug text-blush">{stat.label}</span>
              <span className="mt-2 text-[0.86rem] text-blush/80">— Read the case study</span>
            </Link>
          )}
        </aside>
      </div>
    </div>
  )
}
