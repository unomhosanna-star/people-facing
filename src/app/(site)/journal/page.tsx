import Link from 'next/link'
import {getItems} from '@/lib/content'
import {isShopKind, TOPICS} from '@/lib/taxonomy'
import {Eyebrow, JournalCard} from '@/components/site/cards'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Journal'}

export default async function Journal({searchParams}: {searchParams: Promise<{topic?: string}>}) {
  const {topic} = await searchParams
  const all = (await getItems())
    .filter((i) => !isShopKind(i.kind) && (!i.status || i.status === 'live'))
    .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
  const used = TOPICS.filter((t) => all.some((i) => i.topic === t.value))
  const items = topic ? all.filter((i) => i.topic === topic) : all
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-[0.88rem] transition-colors ${active ? 'border-ink bg-ink text-cream' : 'border-stone text-ink hover:border-ink'}`

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-28 pt-16 md:px-10 md:pt-20">
      <Eyebrow>Journal</Eyebrow>
      <h1 className="display mt-5 max-w-[18ch] text-[clamp(3rem,5.6vw,4.6rem)]">
        Notes on <i className="text-oxblood">serving people well.</i>
      </h1>
      <p className="mt-6 max-w-[36rem] text-[1.15rem] leading-[1.65] text-ink-soft">
        Case studies from real work, and thinking on care, resident experience, operations and gatherings.
      </p>
      {used.length > 1 && (
        <nav aria-label="Topics" className="mt-10 flex flex-wrap gap-2.5">
          <Link href="/journal" className={chip(!topic)}>
            All
          </Link>
          {used.map((t) => (
            <Link key={t.value} href={`/journal?topic=${t.value}`} className={chip(topic === t.value)}>
              {t.label}
            </Link>
          ))}
        </nav>
      )}
      <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <JournalCard key={i._id} item={i} />
        ))}
      </div>
      {items.length === 0 && <p className="mt-14 text-ink-soft">Nothing here yet.</p>}
    </section>
  )
}
