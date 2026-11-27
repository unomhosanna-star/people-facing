import {getItems, getSettings} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  return {title: (await getSettings()).toolsPage?.title}
}

export default async function Page() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead {...s.toolsPage} title={s.toolsPage?.title ?? ''} />
      <Library items={items} presetKinds={['tool', 'build']} />
    </div>
  )
}
