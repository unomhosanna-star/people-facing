/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import {getItems, getSettings} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {kindLabel} from '@/lib/taxonomy'
import {Greeting} from '@/components/greeting'

export const dynamic = 'force-dynamic'

function Wave() {
  return (
    <svg viewBox="0 0 800 20" preserveAspectRatio="none" className="block h-[14px] w-full" aria-hidden="true">
      <path d="M0 10 C 50 0, 100 20, 150 10 S 250 0, 300 10 S 400 20, 450 10 S 550 0, 600 10 S 700 20, 800 10" fill="none" stroke="#C99AA3" strokeWidth="1.6" />
    </svg>
  )
}

export default async function Home() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const hero = imageUrl(s.heroImage, 1400)
  const ready = (st?: string) => st === 'live' || st === 'beta'

  const paths = [
    {href: '/residential', label: s.navLabels?.residential || 'Residential', line: s.systemsCard?.headline, cta: 'Explore'},
    {href: '/gatherings', label: s.navLabels?.gatherings || 'Gatherings', line: s.careCard?.headline, cta: 'Explore'},
    {href: '/kits', label: s.navLabels?.kits || 'Kits', line: s.kitsCard?.headline, cta: 'Browse'},
  ]
  const reading = items.filter((i) => (i.kind === 'caseStudy' || i.kind === 'essay') && ready(i.status)).slice(0, 4)
  const stat = s.homeStat

  return (
    <div className="mx-auto grid max-w-[1040px] gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start lg:gap-10">
      <div className="flex min-w-0 flex-col gap-8">
        {/* Welcome card */}
        <section className="relative isolate overflow-hidden rounded-[16px] border border-line bg-ink text-cream animate-rise">
          {hero && <img src={hero} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55" />}
          <div className="flex min-h-[230px] max-w-[440px] flex-col justify-center gap-2.5 px-8 py-9 sm:px-10">
            <Greeting className="text-[0.9rem] text-blush" />
            <h1 className="text-[clamp(2rem,3.8vw,2.7rem)] font-light leading-[1.02] tracking-[-0.03em]">People Facing</h1>
            {s.eyebrow && (
              <span className="self-start rounded-full border border-cream/35 bg-cream/15 px-2.5 py-0.5 text-[0.74rem]">{s.eyebrow}</span>
            )}
            {s.subline && <p className="text-[0.95rem] leading-relaxed text-cream">{s.subline}</p>}
          </div>
        </section>

        {/* The paths */}
        <section aria-label="Where to start" className="grid gap-4 sm:grid-cols-3">
          {paths.map((p, n) => (
            <Link
              key={p.href}
              href={p.href}
              style={{animationDelay: `${120 + n * 80}ms`}}
              className="card card-hover flex min-h-[112px] flex-col gap-1 p-6 animate-rise hover:border-cobalt/40"
            >
              <span className="font-serif text-[1.15rem] leading-tight">{p.label}</span>
              <span className="flex-1 text-[0.86rem] leading-snug text-ink-soft">{p.line}</span>
              <span className="pt-2 text-[0.86rem] font-medium text-cobalt">{p.cta} →</span>
            </Link>
          ))}
        </section>

        <Wave />
      </div>

      {/* Side column */}
      <aside className="flex flex-col gap-4">
        {reading.length > 0 && (
          <div className="card flex flex-col p-6">
            <p className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">From the library</p>
            {reading.map((r) => (
              <Link key={r._id} href={`/library/${r.slug}`} className="group mt-3 flex flex-col gap-0.5 border-t border-line pt-3">
                <span className="text-[0.72rem] text-oxblood">{kindLabel(r.kind)}</span>
                <span className="font-serif text-[0.98rem] leading-snug group-hover:text-cobalt">{r.title}</span>
              </Link>
            ))}
            <Link href="/library" className="mt-4 border-t border-line pt-3 text-[0.82rem] font-medium text-cobalt">Browse the library →</Link>
          </div>
        )}
        {stat?.value && (
          <Link href={stat.href || '/library'} className="flex flex-col gap-1 rounded-[12px] border border-[#e4cfcb] bg-blush p-6 transition hover:bg-[#ead6d2]">
            <span className="font-serif text-[2.1rem] font-light leading-none text-oxblood">{stat.value}</span>
            <span className="text-[0.86rem] text-ink-soft">{stat.label}</span>
          </Link>
        )}
      </aside>
    </div>
  )
}
