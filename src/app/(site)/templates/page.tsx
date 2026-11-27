import {getItems} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const revalidate = 60
export const metadata = {title: 'Templates'}

export default async function Page() {
  const items = await getItems()
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead eyebrow="Customize" title="Templates" line="Invitations, programs, cards and printables to copy and make your own." />
      <Library items={items} presetKinds={['template', 'workbook', 'resource']} />
    </div>
  )
}
