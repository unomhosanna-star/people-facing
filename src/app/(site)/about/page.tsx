import Link from 'next/link'
import {getSettings} from '@/lib/content'
import {RichText} from '@/components/rich-text'
import {Eyebrow} from '@/components/site/cards'
import {InquirySection} from '@/components/site/inquiry'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'About'}

export default async function About() {
  const s = await getSettings()
  return (
    <>
      <section className="mx-auto max-w-[820px] px-6 pb-24 pt-16 md:pt-20">
        <Eyebrow>About</Eyebrow>
        <h1 className="display mt-5 text-[clamp(2.8rem,5.4vw,4.4rem)]">
          The business of <i className="text-oxblood">serving people well.</i>
        </h1>
        <div className="mt-10">
          <RichText value={s.about} className="text-[1.15rem]" />
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          {s.linkedin && (
            <a href={s.linkedin} target="_blank" rel="noopener" className="btn-pill btn-oxblood">
              LinkedIn
            </a>
          )}
          {s.resume?.length ? (
            <Link href="/resume" className="btn-pill btn-line">
              Résumé
            </Link>
          ) : null}
          {s.youtube && (
            <a href={s.youtube} target="_blank" rel="noopener" className="btn-pill btn-line">
              YouTube
            </a>
          )}
        </div>
      </section>
      <InquirySection title={s.inquiry?.title} line={s.inquiry?.line} />
    </>
  )
}
