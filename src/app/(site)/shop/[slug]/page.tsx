import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound, redirect} from 'next/navigation'
import {getItem} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {isShopKind, kindLabel} from '@/lib/taxonomy'
import {RichText, DownloadButton, Embed} from '@/components/rich-text'
import {Eyebrow} from '@/components/site/cards'
import {InquirySection} from '@/components/site/inquiry'
import {ProductOptions} from '@/components/site/product-options'

export const dynamic = 'force-dynamic'

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const item = await getItem((await params).slug)
  if (!item) return {}
  const img = imageUrl(item.cover, 1200)
  return {title: item.title, description: item.summary, openGraph: img ? {images: [img]} : undefined}
}

export default async function ProductPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const item = await getItem(slug)
  if (!item) notFound()
  if (!isShopKind(item.kind)) redirect(`/journal/${slug}`)

  const cover = imageUrl(item.cover, 1400)
  const gallery = (item.gallery ?? []).map((g) => ({src: imageUrl(g, 600), alt: g?.alt || ''})).filter((g) => g.src)
  const options = (item.options ?? []).filter((o) => o.name)
  const label = item.format === 'service' ? 'For teams' : item.kind === 'product' ? 'Care kit' : kindLabel(item.kind)
  const isService = item.format === 'service'
  const buy = item.buyUrl
  const [featHead, featTail] = splitLast(item.feature?.title ?? '')

  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1280px] px-6 pt-7 text-[0.82rem] text-ink-soft md:px-10">
        <Link href="/" className="hover:text-oxblood">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-oxblood">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{item.title}</span>
      </nav>

      <section className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-16 px-6 pb-24 pt-8 md:px-10">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} alt={item.cover?.alt || ''} className="aspect-[4/5] w-full rounded-[16px] object-cover md:aspect-auto md:h-[640px]" />
          ) : (
            <div className="flex h-[480px] items-center justify-center rounded-[16px] bg-sand font-serif text-[1.6rem] italic text-oxblood">{item.title}</div>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-3.5">
              {gallery.slice(0, 3).map((g) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={g.src} src={g.src!} alt={g.alt} loading="lazy" className="h-[150px] w-full rounded-[12px] object-cover" />
              ))}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-7 pt-2 lg:sticky lg:top-28">
          <Eyebrow>{label}</Eyebrow>
          <h1 className="display -mt-2 text-[clamp(2.8rem,4.6vw,4rem)]">{item.title}</h1>
          {options.length ? (
            <>
              {item.summary && <p className="text-[1.05rem] leading-[1.7] text-ink-soft">{item.summary}</p>}
              <ProductOptions options={options} fallbackPrice={item.price} />
            </>
          ) : (
            <>
              {item.price && <p className="text-[1.25rem] text-ink">{item.status && item.status !== 'live' ? 'Coming soon' : item.price}</p>}
              {item.summary && <p className="text-[1.05rem] leading-[1.7] text-ink-soft">{item.summary}</p>}
            </>
          )}

          {item.personalNote && (
            <div className="flex flex-col gap-1.5 rounded-[14px] bg-blush px-6 py-5">
              <span className="font-serif text-[1.25rem] italic text-oxblood">The personal detail</span>
              <span className="text-[0.95rem] leading-relaxed text-ink">{item.personalNote}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {buy ? (
              <a href={buy} className="btn-pill btn-oxblood flex-[1_1_220px]">
                {item.format === 'digital' ? 'Get it' : 'Buy now'}
              </a>
            ) : (
              <a href="#inquire" className="btn-pill btn-oxblood flex-[1_1_220px]">
                {isService ? 'Start a conversation' : 'Inquire about this kit'}
              </a>
            )}
            {item.feature?.card && (
              <a href="#feature" className="btn-pill btn-line flex-[1_1_180px]">
                Make it yourself
              </a>
            )}
          </div>
          {item.deliveryNote && <p className="-mt-3 text-[0.82rem] text-ink-soft">{item.deliveryNote}</p>}

          {item.downloads?.length ? (
            <div className="flex flex-col gap-2">
              {item.downloads.map((d) => (
                <DownloadButton key={d._key ?? d.label} d={d} />
              ))}
            </div>
          ) : null}

          {item.panels?.length ? (
            <div className="border-t border-line">
              {item.panels.map((p, k) => (
                <details key={p._key ?? k} open={k === 0} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-serif text-[1.3rem] text-ink">
                    {p.title}
                    <span aria-hidden="true" className="font-sans text-[1.3rem] text-oxblood group-open:hidden">+</span>
                    <span aria-hidden="true" className="hidden font-sans text-[1.3rem] text-oxblood group-open:inline">−</span>
                  </summary>
                  <p className="pb-6 text-[0.95rem] leading-[1.7] text-ink-soft">{p.body}</p>
                </details>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {item.embedUrl && (
        <section className="mx-auto max-w-[1100px] px-6 pb-20 md:px-10">
          <Embed url={item.embedUrl} title={item.title} />
        </section>
      )}

      {item.body?.length ? (
        <section className="mx-auto max-w-[760px] px-6 pb-24">
          <RichText value={item.body} />
        </section>
      ) : null}

      {item.feature?.title && (
        <section id="feature" className="scroll-mt-20 border-y border-line bg-paper">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-16 px-6 py-24 md:px-10">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
              {item.feature.eyebrow && <Eyebrow>{item.feature.eyebrow}</Eyebrow>}
              <h2 className="display text-[clamp(2.3rem,4vw,3rem)] leading-[1.05]">
                {featHead} <i>{featTail}</i>
              </h2>
              {item.feature.text && <p className="text-[1.05rem] leading-[1.7] text-ink-soft">{item.feature.text}</p>}
            </div>
            {item.feature.card && (
              <div className="min-w-0 flex-[1_1_440px] -rotate-1 whitespace-pre-line rounded-[6px] border border-line bg-cream px-10 py-11 font-serif text-[1.2rem] leading-[1.7] text-ink shadow-[0_30px_60px_-30px_rgb(41_36_33/0.3)] md:px-13">
                {item.feature.card}
              </div>
            )}
          </div>
        </section>
      )}

      {item.inquire !== false && (
        <InquirySection
          title={isService ? 'Tell me about your team.' : 'Who is this for?'}
          line={
            isService
              ? 'Your clients, your area, and how often you’d use it. I’ll reply personally with how a program could work for you.'
              : 'Tell me a little about them and when it should arrive. I’ll reply personally with what I’d put together.'
          }
          interests={[item.title, 'Something else']}
          defaultInterest={item.title}
          options={options.map((o) => o.name!)}
          askDate={!isService}
          detailLabel={isService ? 'A little about your team' : 'Their favorite flower, color or treat, if you know'}
        />
      )}
    </>
  )
}

function splitLast(s: string): [string, string] {
  const w = s.trim().split(' ')
  return w.length < 4 ? [s, ''] : [w.slice(0, -3).join(' '), w.slice(-3).join(' ')]
}
