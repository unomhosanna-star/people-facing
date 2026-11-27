import {getItems} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const revalidate = 60
export const metadata = {title: 'Videos'}

export default async function Page() {
  const items = await getItems()
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead eyebrow="Watch" title="Videos" line="Short lessons, field notes and systems perspectives." />
      <Library items={items} presetKinds={['video']} />
    </div>
  )
}
