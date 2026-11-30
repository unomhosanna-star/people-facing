import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound, redirect} from 'next/navigation'
import {getItem} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {isShopKind, kindLabel, topicLabel} from '@/lib/taxonomy'
import {DownloadButton, Embed, RichText} from '@/components/rich-text'
import {JournalCard, ProductCard} from '@/components/site/cards'
import {InquirySection} from '@/components/site/inquiry'

export const dynamic = 'force-dynamic'

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const item = await getItem((await params).slug)
  if (!item) return {}
  const img = imageUrl(item.cover, 1200)
  return {title: item.title, description: item.summary, openGraph: img ? {images: [img]} : undefined}
}

export default async function Entry({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const item = await getItem(slug)
  if (!item) notFound()
  if (isShopKind(item.kind)) redirect(`/shop/${slug}`)

  const cover = imageUrl(item.cover, 1600)
  const meta = [kindLabel(item.kind), topicLabel(item.topic)].filter(Boolean).join(' · ')
  const date = item.publishedAt ? new Date(item.publishedAt).toLocaleDateString('en-US', {month: 'long', year: 'numeric'}) : ''
  const facts = item.facts ? Object.entries(item.facts).filter(([k, v]) => v && !k.startsWith('_')) : []
  const video = item.video?.url || item.video?.fileUrl
  const related = item.related ?? []

  return (
    <>
      <article className="mx-auto max-w-[1280px] px-6 pb-24 pt-14 md:px-10 md:pt-20">
        <header className="mx-auto max-w-[820px]">
          <Link href="/journal" className="eyebrow text-ink-soft hover:text-oxblood">
            ← Journal
          </Link>
          <p className="eyebrow mt-8 text-oxblood">{meta}</p>
          <h1 className="display mt-5 text-[clamp(2.8rem,5.4vw,4.4rem)] leading-[1.03]">{item.title}</h1>
          {item.summary && <p className="mt-6 font-serif text-[1.45rem] leading-[1.45] text-ink-soft">{item.summary}</p>}
          {date && <p className="mt-6 text-[0.88rem] text-ink-soft">{date}</p>}
        </header>

        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={item.cover?.alt || ''} className="mx-auto mt-14 max-h-[620px] w-full max-w-[1100px] rounded-[16px] object-cover" />
        )}

        {video && (
          <div className="mx-auto mt-14 max-w-[1000px]">
            {item.video?.url ? (
              <Embed url={item.video.url} title={item.title} />
            ) : (
              <video src={item.video?.fileUrl} controls className="w-full rounded-[16px]" />
            )}
          </div>
        )}

        {facts.length > 0 && (
          <dl className="mx-auto mt-14 grid max-w-[820px] gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow text-ink-soft">{k}</dt>
                <dd className="mt-1.5 text-[0.95rem] text-ink">{String(v)}</dd>
              </div>
            ))}
          </dl>
        )}

        {item.embedUrl && (
          <div className="mx-auto mt-14 max-w-[1100px]">
            <Embed url={item.embedUrl} title={item.title} />
          </div>
        )}

        <div className="mx-auto mt-14 max-w-[720px]">
          <RichText value={item.body} className="dropcap" />
          {item.downloads?.length ? (
            <div className="mt-12 flex flex-col gap-2">
              {item.downloads.map((d) => (
                <DownloadButton key={d._key ?? d.label} d={d} />
              ))}
            </div>
          ) : null}
          {item.cta?.url && (
            <a href={item.cta.url} className="btn-pill btn-oxblood mt-12">
              {item.cta.label || 'Open'}
            </a>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10">
          <p className="eyebrow mb-8 border-t border-line pt-14 text-ink-soft">Related</p>
          <div className="grid gap-10 md:grid-cols-3">
            {related.map((r) => (isShopKind(r.kind) ? <ProductCard key={r._id} item={r} /> : <JournalCard key={r._id} item={r} />))}
          </div>
        </section>
      )}

      <InquirySection
        title="Want this for your team?"
        line="If something here sounds like your building, your agency or your front desk, tell me about it. I reply personally, usually within two days."
        interests={['A program for my team', 'The Sympathy Kit', 'Something else']}
      />
    </>
  )
}
