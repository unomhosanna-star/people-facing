/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import {getItems, getSettings} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {ItemCard, SectionHead} from '@/components/cards'
import {SearchBar} from '@/components/search-bar'

export const dynamic = 'force-dynamic'

function PathCard({
  href,
  eyebrow,
  headline,
  line,
  image,
  tone,
  delay,
}: {
  href: string
  eyebrow?: string
  headline?: string
  line?: string
  image: string | null
  tone: 'dark' | 'light'
  delay: string
}) {
  const dark = tone === 'dark'
  return (
    <Link
      href={href}
      style={{animationDelay: delay}}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[20px] animate-rise sm:min-h-[300px] sm:flex-row ${
        dark ? 'bg-oxblood text-cream' : 'border border-line bg-sand text-ink'
      }`}
    >
      {image && (
        <img
          src={image}
          alt=""
          className={`h-40 w-full object-cover transition duration-[1.2s] group-hover:scale-[1.04] sm:absolute sm:inset-y-0 sm:right-0 sm:-z-10 sm:h-full sm:w-[46%] ${
            dark ? 'sm:[mask-image:linear-gradient(to_right,transparent,black_38%)]' : 'sm:[mask-image:linear-gradient(to_right,transparent,black_30%)]'
          }`}
        />
      )}
      <div className="flex flex-1 flex-col p-7 sm:max-w-[68%] sm:p-9">
        <p className={`eyebrow ${dark ? 'text-cream/75' : 'text-ink-soft'}`}>{eyebrow}</p>
        <h2 className="mt-4 text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[1.06]">{headline}</h2>
        {line && <p className={`mt-3 text-[0.98rem] ${dark ? 'text-cream/85' : 'text-ink-soft'}`}>{line}</p>}
        <span className="mt-auto flex items-center gap-3 pt-8 text-[0.95rem]">
          Explore <span className="arrow-circle !h-9 !w-9 transition group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">→</span>
        </span>
      </div>
    </Link>
  )
}

export default async function Home() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const recent = [...items]
    .filter((i) => i.status === 'live' || i.status === 'beta')
    .sort((a, b) => Number(b.featured ?? 0) - Number(a.featured ?? 0) || (a.order ?? 999) - (b.order ?? 999))
    .slice(0, 3)
  const hero = imageUrl(s.heroImage, 1400)

  return (
    <div className="mx-auto max-w-[1240px]">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[24px] md:grid md:min-h-[440px] md:items-center lg:min-h-[480px]">
        {hero && (
          <img
            src={hero}
            alt=""
            className="pointer-events-none h-56 w-full rounded-[20px] object-cover animate-fade md:absolute md:right-0 md:top-0 md:h-full md:w-[54%] md:rounded-none md:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
          />
        )}
        <div className="relative z-10 min-w-0 py-8 sm:py-14 md:max-w-[55%] lg:pl-2">
          <p className="eyebrow text-ink-soft animate-rise">{s.eyebrow}</p>
          <h1 className="mt-5 max-w-[12ch] text-[clamp(3rem,6.2vw,5.2rem)] leading-[0.98] text-oxblood animate-rise [animation-delay:120ms]">
            {s.headline}
          </h1>
          <p className="mt-6 max-w-[38ch] text-[1.12rem] leading-relaxed text-ink-soft animate-rise [animation-delay:240ms]">{s.subline}</p>
          <div className="mt-8 animate-rise [animation-delay:360ms]">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Two paths */}
      <section className="mt-6 grid gap-4 lg:grid-cols-2" aria-label="Choose a path">
        <PathCard href="/systems" tone="dark" delay="420ms" {...s.systemsCard} image={imageUrl(s.systemsCard?.image, 900)} />
        <PathCard href="/care" tone="light" delay="520ms" {...s.careCard} image={imageUrl(s.careCard?.image, 900)} />
      </section>

      {/* Recently added */}
      {recent.length > 0 && (
        <section className="mt-14">
          <SectionHead title={s.sectionNames?.recentlyAdded ?? 'Recently added'} href="/library" linkLabel="View all in Library" />
          <div className="scroll-x auto-cols-[minmax(260px,80%)] gap-4 pb-2 sm:auto-cols-[minmax(260px,46%)] lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible">
            {recent.map((i) => (
              <ItemCard key={i._id} item={i} size="sm" />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
