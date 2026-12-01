import {getItems, getSettings} from '@/lib/content'
import {PathPage, readyFirst} from '@/components/path-page'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Kits'}

export default async function Kits() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  return (
    <PathPage
      card={s.kitsCard}
      groups={[{title: 'Kits', items: readyFirst(items.filter((i) => i.kind === 'product'))}]}
      empty="The first kits are on their way."
    />
  )
}
