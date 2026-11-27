import {notFound} from 'next/navigation'
import {getSettings} from '@/lib/content'
import {RichText} from '@/components/rich-text'
import {Icon} from '@/components/icons'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Résumé · Hosanna Unom'}

export default async function Resume() {
  const s = await getSettings()
  if (!s.resume?.length) notFound()
  return (
    <div className="mx-auto max-w-[760px] py-6">
      <p className="eyebrow text-ink-soft">Résumé</p>
      <h1 className="mt-3 text-[clamp(2.6rem,5vw,3.8rem)]">Hosanna Unom</h1>
      <div className="mt-4 flex flex-wrap gap-3 print:hidden">
        {s.linkedin && (
          <a href={s.linkedin} target="_blank" rel="noopener" className="btn btn-primary">
            <Icon.linkedin size={17} /> LinkedIn
          </a>
        )}
        {s.email && (
          <a href={`mailto:${s.email}`} className="btn btn-ghost">
            {s.email}
          </a>
        )}
      </div>
      <div className="mt-6 [&_.prose-pf>h2:first-child]:mt-0 [&_.prose-pf>p:first-child]:font-serif [&_.prose-pf>p:first-child]:text-[1.35rem] [&_.prose-pf>p:first-child]:leading-snug">
        <RichText value={s.resume} />
      </div>
    </div>
  )
}
