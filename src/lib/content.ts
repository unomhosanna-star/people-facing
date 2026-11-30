import 'server-only'
import {groq} from 'next-sanity'
import {client} from '@/sanity/client'
import seed from '@/content/seed.json'

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Image = {_seedSrc?: string; asset?: any; alt?: string; hotspot?: any; crop?: any} | null
export type Highlight = {_key?: string; value: string; label: string}
export type Download = {_key?: string; label?: string; url?: string; fileUrl?: string; note?: string}

export type ItemSummary = {
  _id: string
  kind: string
  title: string
  slug: string
  side: 'systems' | 'care'
  summary?: string
  cover?: Image
  status?: string
  publishedAt?: string
  featured?: boolean
  order?: number
  tags?: string[]
  access?: 'free' | 'paid'
  price?: string
  highlights?: Highlight[]
  topic?: string
  format?: 'physical' | 'digital' | 'service'
}

export type Item = ItemSummary & {
  body?: any[]
  video?: {url?: string; fileUrl?: string; duration?: string}
  embedUrl?: string
  downloads?: Download[]
  templateUrl?: string
  buyUrl?: string
  cta?: {label?: string; url?: string}
  facts?: {role?: string; when?: string; setting?: string; scope?: string}
  related?: ItemSummary[]
  gallery?: Image[]
  options?: {_key?: string; name?: string; price?: string; note?: string; includes?: string[]}[]
  personalNote?: string
  deliveryNote?: string
  panels?: {_key?: string; title?: string; body?: string}[]
  feature?: {eyebrow?: string; title?: string; text?: string; card?: string}
  inquire?: boolean
}

export type Settings = {
  eyebrow?: string
  headline?: string
  subline?: string
  heroImage?: Image
  systemsCard?: {eyebrow?: string; headline?: string; line?: string; image?: Image}
  careCard?: {eyebrow?: string; headline?: string; line?: string; image?: Image}
  announcement?: string
  about?: any[]
  resume?: any[]
  linkedin?: string
  youtube?: string
  email?: string
  seoDescription?: string
  libraryPage?: PageCopy
  caseStudiesPage?: PageCopy
  toolsPage?: PageCopy
  templatesPage?: PageCopy
  videosPage?: PageCopy
  savedPage?: PageCopy
  sectionNames?: Record<string, string>
  unfinishedMessage?: string
  navLabels?: Record<string, string>
  promises?: {_key?: string; title?: string; line?: string}[]
  teams?: {eyebrow?: string; title?: string; text?: string; points?: string[]; image?: Image}
  inquiry?: {title?: string; line?: string}
}
export type PageCopy = {eyebrow?: string; title?: string; line?: string}


const listFields = groq`_id, kind, title, "slug": slug.current, side, summary, cover, status, publishedAt, featured, order, tags, access, price, highlights, topic, format`

const LIST = groq`*[_type == "item" && defined(slug.current)] | order(coalesce(order, 9999) asc, publishedAt desc){${listFields}}`

const ONE = groq`*[_type == "item" && slug.current == $slug][0]{
  ...,
  "slug": slug.current,
  body[]{..., _type == "download" => {..., "fileUrl": file.asset->url}, _type == "toggle" => {...}},
  downloads[]{..., "fileUrl": file.asset->url},
  video{..., "fileUrl": file.asset->url},
  related[]->{${listFields}}
}`

const SETTINGS = groq`*[_type == "settings"][0]`

// ---- launch content (used until the dashboard has content) ----
type SeedDoc = any
const seedItems: Item[] = (seed.items as SeedDoc[]).map((d) => ({...d, slug: d.slug.current}))
const seedSort = (a: Item, b: Item) =>
  (a.order ?? 9999) - (b.order ?? 9999) || String(b.publishedAt).localeCompare(String(a.publishedAt))

async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!client) return null
  try {
    return await client.fetch<T>(query, params, {cache: 'no-store'})
  } catch (e) {
    console.error('Sanity fetch failed', e)
    return null
  }
}

export async function getItems(): Promise<ItemSummary[]> {
  const live = await fetchSanity<ItemSummary[]>(LIST)
  if (live && live.length) return live
  return [...seedItems].sort(seedSort)
}

export async function getItem(slug: string): Promise<Item | null> {
  const live = await fetchSanity<Item>(ONE, {slug})
  if (live) return live
  if (client) {
    // Dashboard connected: only fall back to launch content while the dashboard is empty.
    const any = await fetchSanity<number>(groq`count(*[_type == "item"])`)
    if (any) return null
  }
  const d = seedItems.find((x) => x.slug === slug)
  if (!d) return null
  const related = ((d as any).related ?? [])
    .map((r: {_ref: string}) => seedItems.find((x) => x._id === r._ref))
    .filter(Boolean)
  return {...d, related}
}

export async function getSettings(): Promise<Settings> {
  const live = await fetchSanity<Settings>(SETTINGS)
  const base = seed.settings as Settings
  if (!live) return base
  // Anything left empty in the dashboard keeps its launch default (field by field).
  const merge = (a: any, b: any): any => {
    if (b === null || b === undefined || b === '') return a
    if (typeof b !== 'object' || Array.isArray(b) || b.asset || b._seedSrc || !a || typeof a !== 'object') return b
    const out: any = {...a}
    for (const [k, v] of Object.entries(b)) out[k] = merge(a[k], v)
    return out
  }
  return merge(base, live)
}
