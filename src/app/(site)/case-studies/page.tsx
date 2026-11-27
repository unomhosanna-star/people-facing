import {getItems, getSettings} from '@/lib/content'
import {Library, PageHead} from '@/components/library'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  return {title: (await getSettings()).caseStudiesPage?.title}
}

export default async function Page() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHead {...s.caseStudiesPage} title={s.caseStudiesPage?.title ?? ''} />
      <Library items={items} presetKinds={['caseStudy']} showSideFilter={false} />
    </div>
  )
}
