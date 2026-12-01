import {getItems, getSettings} from '@/lib/content'
import {PathPage, readyFirst} from '@/components/path-page'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Residential'}

export default async function Residential() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const mine = items.filter((i) => i.side === 'systems' && i.kind !== 'product')
  const tools = ['tool', 'build']
  return (
    <PathPage
      card={s.systemsCard}
      groups={[
        {title: 'Systems & case studies', items: readyFirst(mine.filter((i) => !tools.includes(i.kind)))},
        {title: s.navLabels?.tools || 'Tools & demos', items: readyFirst(mine.filter((i) => tools.includes(i.kind))), href: '/tools'},
      ]}
    />
  )
}
