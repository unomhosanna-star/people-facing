import {getItems, getSettings} from '@/lib/content'
import {World} from '@/components/world'

export const revalidate = 60
export const metadata = {title: 'Care, gatherings & everyday hospitality'}

export default async function Care() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  return (
    <World
      side="care"
      tone="light"
      items={items}
      card={s.careCard}
      sections={[
        {title: 'Apps & templates', kinds: ['tool', 'build', 'template', 'resource', 'workbook'], href: '/templates'},
        {title: 'Gatherings, recipes & kits', kinds: ['gathering', 'recipe', 'product']},
        {title: 'Watch & read', kinds: ['video', 'essay'], style: 'strip'},
      ]},
        {title: 'Templates & printables', kinds: ['template', 'resource', 'workbook'], href: '/templates'},
        {title: 'Gatherings & recipes', kinds: ['gathering', 'recipe']},
        {title: 'Watch', kinds: ['video', 'essay'], style: 'strip'},
        {title: 'Hospitality kits', kinds: ['product']},
      ]}
    />
  )
}
