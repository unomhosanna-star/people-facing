import {getItems} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const revalidate = 60
export const metadata = {title: 'Tools & apps'}

export default async function Page() {
  const items = await getItems()
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead eyebrow="Use" title="Tools & apps" line="Practical tools to diagnose, design, plan and deliver better experiences." />
      <Library items={items} presetKinds={['tool', 'build']} />
    </div>
  )
}
