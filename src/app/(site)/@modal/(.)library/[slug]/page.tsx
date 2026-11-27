import {notFound} from 'next/navigation'
import {getItem} from '@/lib/content'
import {ItemView} from '@/components/item-view'
import {Sheet} from '@/components/modal'

export default async function ItemSheet({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const item = await getItem(slug)
  if (!item) notFound()
  return (
    <Sheet href={`/library/${slug}`}>
      <ItemView item={item} inModal />
    </Sheet>
  )
}
