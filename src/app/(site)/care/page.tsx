import {getItems, getSettings} from '@/lib/content'
import {World} from '@/components/world'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Care, gatherings & everyday hospitality'}

export default async function Care() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const n = s.sectionNames ?? {}
  return (
    <World
      side="care"
      tone="light"
      items={items}
      card={s.careCard}
      sections={[
        {title: n.careApps ?? 'Apps & templates', kinds: ['tool', 'build', 'template', 'resource', 'workbook'], href: '/templates'},
        {title: n.careGatherings ?? 'Gatherings, recipes & kits', kinds: ['gathering', 'recipe', 'product']},
        {title: n.careWatch ?? 'Watch & read', kinds: ['video', 'essay'], style: 'strip'},
      ]}
    />
  )
}
