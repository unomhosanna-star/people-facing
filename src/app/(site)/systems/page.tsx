import {getItems, getSettings} from '@/lib/content'
import {World} from '@/components/world'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Service delivery systems'}

export default async function Systems() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const n = s.sectionNames ?? {}
  return (
    <World
      side="systems"
      tone="dark"
      items={items}
      card={s.systemsCard}
      sections={[
        {title: n.systemsCaseStudies ?? 'Case studies', kinds: ['caseStudy'], style: 'large', href: '/case-studies'},
        {title: n.systemsBuilds ?? 'Product builds & tools', kinds: ['build', 'tool'], href: '/tools'},
        {title: n.systemsEssays ?? 'Essays & ideas', kinds: ['essay'], style: 'rows'},
        {title: n.systemsWatch ?? 'Watch', kinds: ['video'], style: 'strip', href: '/videos'},
        {title: n.systemsResources ?? 'Workbooks & resources', kinds: ['workbook', 'resource', 'template'], style: 'strip'},
      ]}
    />
  )
}
