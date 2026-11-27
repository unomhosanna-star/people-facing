import {getItems, getSettings} from '@/lib/content'
import {PageHead} from '@/components/library'
import {SavedList} from '@/components/saved-list'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Saved', robots: {index: false}}

export default async function Saved() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead {...s.savedPage} title={s.savedPage?.title ?? 'Saved'} />
      <SavedList items={items} />
    </div>
  )
}
