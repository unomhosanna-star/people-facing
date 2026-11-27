import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {getSettings, getItem, getItems} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {ItemView} from '@/components/item-view'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  return (await getItems()).map((i) => ({slug: i.slug}))
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params
  const item = await getItem(slug)
  if (!item) return {}
  const img = imageUrl(item.cover, 1200)
  return {
    title: item.title,
    description: item.summary,
    alternates: {canonical: `/library/${slug}`},
    openGraph: {title: item.title, description: item.summary, type: 'article', ...(img ? {images: [img]} : {})},
  }
}

export default async function ItemPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const [item, s] = await Promise.all([getItem(slug), getSettings()])
  if (!item) notFound()
  return <ItemView item={item} unfinishedMessage={s.unfinishedMessage} />
}
