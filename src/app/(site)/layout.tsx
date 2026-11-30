import {SiteFooter, SiteHeader} from '@/components/site/chrome'
import {getSettings} from '@/lib/content'

export const dynamic = 'force-dynamic'

export default async function SiteLayout({children}: {children: React.ReactNode}) {
  const s = await getSettings()
  return (
    <div className="min-h-screen bg-cream text-ink">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2">
        Skip to content
      </a>
      {s.announcement && <div className="bg-oxblood px-6 py-2.5 text-center text-[0.85rem] text-cream">{s.announcement}</div>}
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter email={s.email} linkedin={s.linkedin} youtube={s.youtube} />
    </div>
  )
}
