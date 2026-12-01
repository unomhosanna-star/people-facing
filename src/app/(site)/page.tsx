/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import {getItems, getSettings} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {kindLabel, statusLabel} from '@/lib/taxonomy'
import {Greeting} from '@/components/greeting'

export const dynamic = 'force-dynamic'

function Wave() {
  return (
    <svg viewBox="0 0 800 20" preserveAspectRatio="none" className="block h-[18px] w-full" aria-hidden="true">
      <path d="M0 10 C 50 0, 100 20, 150 10 S 250 0, 300 10 S 400 20, 450 10 S 550 0, 600 10 S 700 20, 800 10" fill="none" stroke="#C99AA3" strokeWidth="2" />
    </svg>
  )
}

export default async function Home() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const hero = imageUrl(s.heroImage, 1600)
  const ready = (st?: string) => st === 'live' || st === 'beta'

  const paths = [
    {href: '/residential', label: s.navLabels?.residential || 'Residential', line: s.systemsCard?.headline, cta: 'Explore'},
    {href: '/gatherings', label: s.navLabels?.gatherings || 'Gatherings', line: s.careCard?.headline, cta: 'Explore'},
    {href: '/kits', label: s.navLabels?.kits || 'Kits', line: s.kitsCard?.headline, cta: 'Browse'},
  ]
  const tools = items
    .filter((i) => i.kind === 'tool' || i.kind === 'build')
    .sort((a, b) => Number(ready(b.status)) - Number(ready(a.status)))
    .slice(0, 4)
  const reading = items.filter((i) => (i.kind === 'caseStudy' || i.kind === 'essay') && ready(i.status)).slice(0, 4)
  const stat = s.homeStat

  return (
    <div className="mx-auto grid max-w-[1240px] gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-6">
        {/* Welcome card */}
        <section className="relative isolate overflow-hidden rounded-[20px] bg-ink text-cream animate-rise">
          {hero && <img src={hero} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55" />}
          <div className="flex min-h-[300px] max-w-[580px] flex-col justify-center gap-3 px-7 py-9 sm:px-10">
            <Greeting className="text-[1rem] text-blush" />
            <h1 className="text-[clamp(2.6rem,5vw,3.6rem)] font-light leading-[1.02] tracking-[-0.03em]">People Facing</h1>
            {s.eyebrow && (
              <span className="self-start rounded-full border border-cream/35 bg-cream/15 px-3 py-1 text-[0.82rem]">{s.eyebrow}</span>
            )}
            {s.subline && <p className="text-[1.05rem] leading-relaxed text-cream">{s.subline}</p>}
          </div>
        </section>

        {/* The paths */}
        <section aria-label="Where to start" className="grid gap-3.5 sm:grid-cols-3">
          {paths.map((p, n) => (
            <Link
              key={p.href}
              href={p.href}
              style={{animationDelay: `${120 + n * 80}ms`}}
              className="card card-hover flex min-h-[150px] flex-col gap-1.5 p-5 animate-rise"
            >
              <span className="font-serif text-[1.45rem] leading-tight">{p.label}</span>
              <span className="flex-1 text-[0.95rem] leading-snug text-ink-soft">{p.line}</span>
              <span className="text-[0.95rem] font-medium text-cobalt">{p.cta} →</span>
            </Link>
          ))}
        </section>

        <Wave />

        {/* Tools & demos */}
        {tools.length > 0 && (
          <section className="flex flex-col gap-3.5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[1.75rem]">{s.navLabels?.tools || 'Tools & demos'}</h2>
              <Link href="/tools" className="text-sm text-ink-soft hover:text-cobalt">All tools →</Link>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {tools.map((t) => (
                <Link key={t._id} href={`/library/${t.slug}`} className="card card-hover flex flex-col gap-1.5 p-5">
                  <span className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${ready(t.status) ? 'text-oxblood' : 'text-ink-soft'}`}>
                    {t.kind === 'build' ? 'Demo' : 'Tool'}
                    {t.status && t.status !== 'live' ? ` · ${statusLabel(t.status)}` : ''}
                  </span>
                  <span className="font-serif text-[1.4rem] leading-tight">{t.title}</span>
                  {t.summary && <span className="line-clamp-2 text-[0.95rem] leading-snug text-ink-soft">{t.summary}</span>}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Side column */}
      <aside className="flex flex-col gap-3.5">
        {reading.length > 0 && (
          <div className="card flex flex-col p-5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">From the library</p>
            {reading.map((r) => (
              <Link key={r._id} href={`/library/${r.slug}`} className="group mt-3 flex flex-col gap-0.5 border-t border-line pt-3">
                <span className="text-[0.8rem] text-oxblood">{kindLabel(r.kind)}</span>
                <span className="font-serif text-[1.12rem] leading-snug group-hover:text-cobalt">{r.title}</span>
              </Link>
            ))}
            <Link href="/library" className="mt-4 text-sm font-medium text-cobalt">Browse the library →</Link>
          </div>
        )}
        {stat?.value && (
          <Link href={stat.href || '/library'} className="flex flex-col gap-1 rounded-[14px] bg-blush p-5 transition hover:bg-[#ead6d2]">
            <span className="font-serif text-[2.8rem] font-light leading-none text-oxblood">{stat.value}</span>
            <span className="text-[0.95rem] text-ink-soft">{stat.label}</span>
          </Link>
        )}
      </aside>
    </div>
  )
}
