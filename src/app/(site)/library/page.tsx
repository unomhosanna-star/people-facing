import {getItems, getSettings} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const revalidate = 60

export async function generateMetadata() {
  return {title: (await getSettings()).libraryPage?.title}
}

export default async function Page() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead {...s.libraryPage} title={s.libraryPage?.title ?? ''} />
      <Library items={items} />
    </div>
  )
}
