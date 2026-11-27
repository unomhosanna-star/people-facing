import {getItems} from '@/lib/content'
import {PageHead} from '@/components/library'
import {SavedList} from '@/components/saved-list'

export const revalidate = 60
export const metadata = {title: 'Saved', robots: {index: false}}

export default async function Saved() {
  const items = await getItems()
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead eyebrow="Yours" title="Saved" line="Everything you’ve bookmarked, kept in this browser." />
      <SavedList items={items} />
    </div>
  )
}
