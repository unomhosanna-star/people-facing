import Link from 'next/link'
import {getItems, getSettings} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {isShopKind} from '@/lib/taxonomy'
import {Eyebrow, JournalCard, ProductCard, SectionHead} from '@/components/site/cards'
import {InquirySection} from '@/components/site/inquiry'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const shop = items.filter((i) => isShopKind(i.kind))
  const ready = shop.filter((i) => !i.status || i.status === 'live' || i.status === 'beta')
  const collection = [...ready, ...shop.filter((i) => !ready.includes(i))].slice(0, 3)
  const journal = items
    .filter((i) => !isShopKind(i.kind) && (!i.status || i.status === 'live'))
    .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
    .slice(0, 3)
  const hero = imageUrl(s.heroImage, 1400)
  const teamsImg = imageUrl(s.teams?.image, 1200)
  const [h1a, h1b] = splitForItalic(s.headline || 'Better service for better outcomes.')

  return (
    <>
      <section className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-6 pb-24 pt-16 md:px-10 md:pt-20">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7 animate-rise">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h1 className="display text-[clamp(3rem,6.2vw,5.4rem)]">
            {h1a} <i className="text-oxblood">{h1b}</i>
          </h1>
          {s.subline && <p className="max-w-[34rem] text-[1.2rem] leading-[1.65] text-ink-soft">{s.subline}</p>}
          <div className="mt-2 flex flex-wrap gap-3.5">
            <Link href="/shop" className="btn-pill btn-oxblood">
              Shop care kits
            </Link>
            <Link href="/teams" className="btn-pill btn-line">
              Work with me
            </Link>
          </div>
        </div>
        {hero && (
          <div className="min-w-0 flex-[1_1_400px] animate-fade [animation-delay:200ms]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero} alt="" className="h-[clamp(420px,52vw,620px)] w-full rounded-[999px_999px_16px_16px] object-cover" />
          </div>
        )}
      </section>

      {s.promises?.length ? (
        <section className="border-y border-line bg-paper">
          <div className="mx-auto grid max-w-[1280px] gap-8 px-6 py-8 sm:grid-cols-3 md:px-10">
            {s.promises.map((p) => (
              <p key={p._key ?? p.title} className="text-[0.95rem] leading-relaxed text-ink-soft">
                <span className="font-serif text-[1.25rem] text-ink">{p.title}</span>
                <br />
                {p.line}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {collection.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 pb-10 pt-28 md:px-10">
          <SectionHead eyebrow="The collection" title="Thoughtful things," italic="ready to give" href="/shop" />
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {collection.map((i, k) => (
              <ProductCard key={i._id} item={i} priority={k === 0} />
            ))}
          </div>
        </section>
      )}

      {s.teams?.title && (
        <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-10">
          <div className="flex flex-wrap overflow-hidden rounded-[20px] border border-line bg-paper">
            {teamsImg && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={teamsImg} alt="" className="h-[320px] min-w-0 flex-[1_1_380px] object-cover md:h-auto md:min-h-[460px] md:self-stretch" />
            )}
            <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-center gap-5 p-10 md:p-16">
              <Eyebrow>{s.teams.eyebrow}</Eyebrow>
              <h2 className="display text-[clamp(2.2rem,3.6vw,2.8rem)] leading-[1.08]">{s.teams.title}</h2>
              {s.teams.text && <p className="text-[1.05rem] leading-[1.7] text-ink-soft">{s.teams.text}</p>}
              {s.teams.points?.length ? (
                <ul className="flex flex-col gap-2.5">
                  {s.teams.points.map((p) => (
                    <li key={p} className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="h-[7px] w-[7px] flex-none -translate-y-[2px] rounded-full bg-oxblood" />
                      {p}
                    </li>
                  ))}
                </ul>
              ) : null}
              <Link href="/teams" className="btn-pill mt-2 self-start border border-ink text-ink hover:bg-ink hover:text-cream">
                Start a conversation
              </Link>
            </div>
          </div>
        </section>
      )}

      {journal.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-6 md:px-10">
          <div className="border-t border-line pt-16">
            <SectionHead eyebrow="Journal" title="Notes on" italic="serving people well" href="/journal" linkLabel="All entries" />
            <div className="grid gap-10 md:grid-cols-3">
              {journal.map((i) => (
                <JournalCard key={i._id} item={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <InquirySection title={s.inquiry?.title} line={s.inquiry?.line} interests={['The Sympathy Kit', 'A program for my team', 'Something else']} />
    </>
  )
}

/** "Better service for better outcomes." → ["Better service for better", "outcomes."] */
function splitForItalic(s: string): [string, string] {
  const w = s.trim().split(' ')
  return w.length < 3 ? [s, ''] : [w.slice(0, -1).join(' '), w[w.length - 1]]
}
