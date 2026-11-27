import {notFound} from 'next/navigation'
import {getSettings, getItem} from '@/lib/content'
import {ItemView} from '@/components/item-view'
import {Sheet} from '@/components/modal'

export default async function ItemSheet({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const [item, s] = await Promise.all([getItem(slug), getSettings()])
  if (!item) notFound()
  return (
    <Sheet href={`/library/${slug}`}>
      <ItemView item={item} inModal unfinishedMessage={s.unfinishedMessage} />
    </Sheet>
  )
}
