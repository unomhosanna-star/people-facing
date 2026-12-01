import {getItems, getSettings} from '@/lib/content'
import {PathPage, readyFirst} from '@/components/path-page'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Gatherings'}

export default async function Gatherings() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const mine = items.filter((i) => i.side === 'care' && i.kind !== 'product')
  return <PathPage card={s.careCard} groups={[{title: 'Gatherings', items: readyFirst(mine)}]} empty="New gatherings work is on its way." />
}
