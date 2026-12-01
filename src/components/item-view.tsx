/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type {Item} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {isDirectVideo, toEmbed} from '@/lib/embed'
import {kindLabel, SIDES} from '@/lib/taxonomy'
import {DownloadButton, Embed, RichText, headingsOf} from './rich-text'
import {ItemCard, StatusPill} from './cards'
import {SaveButton} from './save'
import {Icon} from './icons'

function fmtDate(d?: string) {
  if (!d) return null
  return new Date(d).toLocaleDateString('en-US', {month: 'long', year: 'numeric'})
}

export function ItemView({item, inModal = false, unfinishedMessage}: {item: Item; inModal?: boolean; unfinishedMessage?: string}) {
  const cover = imageUrl(item.cover, 1800)
  const toc = headingsOf(item.body)
  const side = SIDES.find((s) => s.value === item.side)
  const facts = Object.entries(item.facts ?? {}).filter(([, v]) => v) as [string, string][]
  const unfinished = item.status === 'inDevelopment' || item.status === 'comingSoon'
  const video = item.video?.fileUrl || item.video?.url
  const isEssay = item.kind === 'essay'

  return (
    <article className="mx-auto min-w-0 max-w-[900px]">
      {!inModal && (
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-ink-soft">
          <Link href="/library" className="hover:text-oxblood">Library</Link>
          <span>/</span>
          <Link href={item.kind === 'product' ? '/kits' : (side?.href ?? '/library')} className="hover:text-oxblood">{item.kind === 'product' ? 'Kits' : side?.short}</Link>
        </nav>
      )}

      {/* Header */}
      <header className="animate-rise">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="pill bg-oxblood text-cream">{kindLabel(item.kind)}</span>
          <StatusPill status={item.status} />
          {item.publishedAt && !unfinished && <span className="ml-1 text-sm text-ink-soft">{fmtDate(item.publishedAt)}</span>}
        </div>
        <h1 className={`max-w-[20ch] text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.04] ${isEssay ? 'italic' : ''}`}>{item.title}</h1>
        {item.summary && <p className="mt-4 max-w-[62ch] text-[1rem] leading-relaxed text-ink-soft">{item.summary}</p>}

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          {item.access === 'paid' && item.buyUrl && (
            <a href={item.buyUrl} target="_blank" rel="noopener" className="btn btn-primary">
              <Icon.bag size={16} /> Buy{item.price ? ` · ${item.price}` : ''}
            </a>
          )}
          {item.templateUrl && (
            <a href={item.templateUrl} target="_blank" rel="noopener" className="btn btn-act">
              Use this template <Icon.external size={15} />
            </a>
          )}
          {item.cta?.url && (
            <a href={item.cta.url} target={item.cta.url.startsWith('/') ? undefined : '_blank'} rel="noopener" className="btn btn-act">
              {item.cta.label || 'Open'} <Icon.external size={15} />
            </a>
          )}
          {item.downloads?.length ? (
            <a href="#downloads" className="btn btn-ghost">
              <Icon.download size={16} /> {item.downloads.length > 1 ? 'Downloads' : item.downloads[0].label || 'Download'}
            </a>
          ) : null}
          <SaveButton id={item._id} title={item.title} variant="button" />
        </div>
      </header>

      {/* Facts + highlights */}
      {(facts.length > 0 || item.highlights?.length) && (
        <section className="mt-10 animate-rise [animation-delay:120ms]">
          {facts.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 border-y border-line py-5 sm:grid-cols-4">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow text-ink-soft">{k}</dt>
                  <dd className="mt-1 text-[0.95rem] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {item.highlights?.length ? (
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {item.highlights.map((h, i) => (
                <div key={h._key ?? i} className={`rounded-[14px] p-5 ${i === 0 ? 'bg-oxblood text-cream' : 'border border-line bg-paper'}`}>
                  <div className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] font-light leading-none">{h.value}</div>
                  <div className={`mt-3 text-[0.85rem] leading-snug ${i === 0 ? 'text-cream/80' : 'text-ink-soft'}`}>{h.label}</div>
                </div>
              ))}
            </div>
          ) : null}
        </section>
      )}

      {/* Cover */}
      {cover && !item.embedUrl && !video && (
        <figure className="mt-10 overflow-hidden rounded-[18px] border border-line animate-fade">
          <img src={cover} alt={item.cover?.alt || ''} className="max-h-[560px] w-full object-cover" />
        </figure>
      )}

      {/* Main video */}
      {video && (
        <div className="mt-10">
          {isDirectVideo(video) || item.video?.fileUrl ? (
            <video src={video} controls playsInline className="w-full rounded-[18px] border border-line bg-ink" poster={cover || undefined} />
          ) : toEmbed(video).kind === 'video' ? (
            <Embed url={video} title={item.title} />
          ) : (
            <a href={video} target="_blank" rel="noopener" className="btn btn-act">Watch <Icon.external size={15} /></a>
          )}
          {item.video?.duration && <p className="mt-2 text-sm text-ink-soft">{item.video.duration}</p>}
        </div>
      )}

      {/* Live demo / app */}
      {item.embedUrl && (
        <div className="mt-10">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-cobalt" />
            <span className="eyebrow text-ink-soft">Live demo</span>
            <a href={item.embedUrl} target="_blank" rel="noopener" className="ml-auto flex items-center gap-1.5 text-sm text-ink-soft hover:text-cobalt">
              Full screen <Icon.external size={14} />
            </a>
          </div>
          <Embed url={item.embedUrl} title={item.title} aspect="app" />
        </div>
      )}

      {/* Not finished yet */}
      {unfinished && !item.body?.length && (
        <div className="mt-10 grid gap-6 rounded-[18px] border border-dashed border-stone bg-paper p-7 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="eyebrow text-cobalt">{item.status === 'inDevelopment' ? 'In development' : 'Coming soon'}</p>
            <p className="mt-2 max-w-[52ch] font-serif text-2xl leading-snug">
              {unfinishedMessage}
            </p>
          </div>
          <SaveButton id={item._id} title={item.title} variant="button" />
        </div>
      )}

      {/* Body */}
      {item.body?.length ? (
        <div className={`mt-12 grid gap-10 ${toc.length >= 3 ? 'lg:grid-cols-[200px_minmax(0,1fr)]' : ''}`}>
          {toc.length >= 3 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <p className="eyebrow mb-3 text-ink-soft">On this page</p>
                <ol className="space-y-2 border-l border-line text-sm">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-3 text-ink-soft hover:border-oxblood hover:text-oxblood">
                        {t.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          )}
          <div className={`min-w-0 max-w-[68ch] ${toc.length >= 3 ? '' : 'mx-auto'} [&_.prose-pf>h2:first-child]:mt-0 [&_.prose-pf>h2:first-child]:border-0 [&_.prose-pf>h2:first-child]:pt-0`}>
            <RichText value={item.body} className={isEssay ? 'text-[1.14rem] [&>p:first-child]:font-serif [&>p:first-child]:text-[1.6rem] [&>p:first-child]:leading-snug' : ''} />
          </div>
        </div>
      ) : null}

      {/* Downloads */}
      {item.downloads?.length ? (
        <section id="downloads" className="mx-auto mt-14 max-w-[68ch] scroll-mt-24">
          <h2 className="mb-4 text-2xl">Take it with you</h2>
          <div className="grid gap-3">
            {item.downloads.map((d, i) => (
              <DownloadButton key={d._key ?? i} d={d} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Related */}
      {item.related?.length ? (
        <section className="mt-16 border-t border-line pt-8">
          <h2 className="mb-5 text-2xl">Related in the suite</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {item.related.map((r) => (
              <ItemCard key={r._id} item={r} size="sm" />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  )
}
