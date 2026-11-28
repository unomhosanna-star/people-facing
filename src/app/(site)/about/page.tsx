import {getSettings} from '@/lib/content'
import {RichText} from '@/components/rich-text'
import {Icon, Mark} from '@/components/icons'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'About'}

export default async function About() {
  const s = await getSettings()
  return (
    <div className="mx-auto max-w-[760px] py-6">
      <Mark size={40} className="text-oxblood animate-rise" />
      <h1 className="mt-6 text-[clamp(2.6rem,5vw,3.8rem)] animate-rise">About People Facing</h1>
      <div className="mt-8 animate-rise [animation-delay:120ms]">
        <RichText value={s.about} className="text-[1.15rem]" />
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        {s.linkedin && (
          <a href={s.linkedin} target="_blank" rel="noopener" className="btn btn-primary">
            <Icon.linkedin size={17} /> LinkedIn
          </a>
        )}
        {s.youtube && (
          <a href={s.youtube} target="_blank" rel="noopener" className="btn btn-ghost">
            YouTube
          </a>
        )}
        {s.resume?.length ? (
          <a href="/resume" className="btn btn-ghost">
            Résumé
          </a>
        ) : null}
        {s.email && (
          <a href={`mailto:${s.email}`} className="btn btn-ghost">
            Get in touch
          </a>
        )}
      </div>
    </div>
  )
}
