import {getItems} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const revalidate = 60
export const metadata = {title: 'The Library'}

export default async function Page() {
  const items = await getItems()
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead eyebrow="Explore" title="The Library" line="Resources, tools and ideas across service and everyday hospitality." />
      <Library items={items} />
    </div>
  )
}
