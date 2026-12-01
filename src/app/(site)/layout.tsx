import {Shell} from '@/components/shell'
import {getItems, getSettings} from '@/lib/content'

export const dynamic = 'force-dynamic'

export default async function SiteLayout({children, modal}: {children: React.ReactNode; modal: React.ReactNode}) {
  const [items, settings] = await Promise.all([getItems(), getSettings()])
  const index = [...items]
    .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
    .map((i) => ({id: i._id, slug: i.slug, title: i.title, kind: i.kind, side: i.side, summary: i.summary, tags: i.tags, status: i.status}))
  return (
    <Shell
      modal={modal}
      index={index}
      announcement={settings.announcement}
      labels={settings.navLabels}
      links={{linkedin: settings.linkedin, youtube: settings.youtube, email: settings.email}}
      callLine={settings.callLine}
    >
      {children}
    </Shell>
  )
}
