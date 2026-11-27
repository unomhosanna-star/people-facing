import {getItems, getSettings} from '@/lib/content'
import {World} from '@/components/world'

export const revalidate = 60
export const metadata = {title: 'Service delivery systems'}

export default async function Systems() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  return (
    <World
      side="systems"
      tone="dark"
      items={items}
      card={s.systemsCard}
      sections={[
        {title: 'Case studies', kinds: ['caseStudy'], style: 'large', href: '/case-studies'},
        {title: 'Product builds & tools', kinds: ['build', 'tool'], href: '/tools'},
        {title: 'Essays & ideas', kinds: ['essay'], style: 'rows'},
        {title: 'Watch', kinds: ['video'], style: 'strip', href: '/videos'},
        {title: 'Workbooks & resources', kinds: ['workbook', 'resource', 'template'], style: 'strip'},
      ]}
    />
  )
}
