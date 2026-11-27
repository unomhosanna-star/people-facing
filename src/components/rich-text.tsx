/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import {PortableText, type PortableTextComponents} from '@portabletext/react'
import Link from 'next/link'
import {imageUrl} from '@/sanity/client'
import {toEmbed} from '@/lib/embed'
import {Icon} from './icons'

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const text = (b: any) => (b?.children ?? []).map((c: any) => c.text).join('')

export function headingsOf(body?: any[]) {
  return (body ?? []).filter((b) => b._type === 'block' && b.style === 'h2').map((b) => ({id: slugify(text(b)), title: text(b)}))
}

export function Embed({url, title, aspect = '16/9'}: {url: string; title?: string; aspect?: string}) {
  const {src} = toEmbed(url)
  const style = aspect === 'app' ? {height: 'min(82vh, 860px)'} : {aspectRatio: aspect}
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-sand" style={style}>
      <iframe
        src={src}
        title={title || 'Embedded content'}
        className="h-full w-full"
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
        allowFullScreen
      />
    </div>
  )
}

export function DownloadButton({d}: {d: {label?: string; url?: string; fileUrl?: string; note?: string}}) {
  const href = d.fileUrl ? `${d.fileUrl}?dl=` : d.url
  if (!href) return null
  return (
    <a href={href} className="group flex items-center gap-4 rounded-xl border border-line bg-paper px-4 py-3 transition hover:border-oxblood" download>
      <span className="grid h-10 w-10 place-items-center rounded-full bg-oxblood text-cream">
        <Icon.download size={17} />
      </span>
      <span className="flex-1">
        <span className="block font-medium">{d.label || 'Download'}</span>
        {d.note && <span className="block text-sm text-ink-soft">{d.note}</span>}
      </span>
      <Icon.arrow size={16} className="text-ink-soft transition group-hover:translate-x-1" />
    </a>
  )
}

const components: PortableTextComponents = {
  block: {
    h2: ({children, value}) => <h2 id={slugify(text(value))}>{children}</h2>,
    h3: ({children, value}) => <h3 id={slugify(text(value))}>{children}</h3>,
    blockquote: ({children}) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({children, value}) => {
      const href: string = value?.href || '#'
      return href.startsWith('/') ? (
        <Link href={href}>{children}</Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({value}) => {
      const src = imageUrl(value, 1600)
      if (!src) return null
      return (
        <figure className="my-8">
          <img src={src} alt={value.alt || ''} loading="lazy" className="w-full" />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      )
    },
    embed: ({value}) => (
      <div className="my-8">
        <Embed url={value.url} title={value.title} aspect={value.aspect} />
        {value.title && <p className="mt-2 text-sm text-ink-soft">{value.title}</p>}
      </div>
    ),
    download: ({value}) => (
      <div className="my-6">
        <DownloadButton d={value} />
      </div>
    ),
    callout: ({value}) => (
      <div className="my-8 rounded-xl border-l-2 border-oxblood bg-blush px-5 py-4 font-serif text-[1.25rem] leading-snug">{value.text}</div>
    ),
    toggle: ({value}) => (
      <details className="group my-6 rounded-xl border border-line bg-paper px-5 py-1 open:pb-4">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium [&::-webkit-details-marker]:hidden">
          {value.title}
          <span className="grid h-6 w-6 place-items-center rounded-full border border-stone text-ink-soft transition group-open:rotate-45">
            <Icon.plus size={14} />
          </span>
        </summary>
        <div className="prose-pf text-[1rem]">
          <PortableText value={value.body ?? []} components={components} />
        </div>
      </details>
    ),
    swipe: ({value}) => (
      <div className="scroll-x -mx-1 my-8 auto-cols-[minmax(240px,78%)] gap-3 px-1 pb-2 sm:auto-cols-[minmax(260px,46%)]">
        {(value.cards ?? []).map((c: any, i: number) => (
          <div key={c._key ?? i} className="flex flex-col rounded-xl border border-line bg-paper p-5">
            <span className="mb-6 font-serif text-sm text-oxblood">{String(i + 1).padStart(2, '0')}</span>
            {c.title && <span className="font-serif text-xl leading-tight">{c.title}</span>}
            {c.text && <span className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{c.text}</span>}
          </div>
        ))}
      </div>
    ),
  },
}

export function RichText({value, className = ''}: {value?: any[]; className?: string}) {
  if (!value?.length) return null
  return (
    <div className={`prose-pf ${className}`}>
      <PortableText value={value} components={components} />
    </div>
  )
}
