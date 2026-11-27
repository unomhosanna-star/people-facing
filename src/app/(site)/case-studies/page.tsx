import {getItems} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const revalidate = 60
export const metadata = {title: 'Case studies'}

export default async function Page() {
  const items = await getItems()
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead eyebrow="Service delivery systems" title="Case studies" line="Real problems, how they were solved, and the playbooks that came out of them." />
      <Library items={items} presetKinds={['caseStudy']} showSideFilter={false} />
    </div>
  )
}
