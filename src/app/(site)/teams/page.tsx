import Link from 'next/link'
import {getItems, getSettings} from '@/lib/content'
import {imageUrl} from '@/sanity/client'
import {isShopKind} from '@/lib/taxonomy'
import {Eyebrow, JournalCard} from '@/components/site/cards'
import {InquirySection} from '@/components/site/inquiry'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'For teams'}

const OFFERS = [
  {
    title: 'Care and bereavement programs',
    text: 'For home care agencies and senior living: a standing sympathy kit, a note your caregivers can fill in, and delivery handled.',
    href: '/shop/care-team-program',
  },
  {
    title: 'Resident experience',
    text: 'For property teams: one resident guide, a newsletter that points to it, and a move-in that answers questions before they’re asked.',
    href: '/journal/resident-communications',
  },
  {
    title: 'Operations fixes',
    text: 'Renewals, parking, service requests and SOPs: find where the friction is, build the system, and make it someone’s job.',
    href: '/journal/renewal-strategy',
  },
]

export default async function Teams() {
  const [items, s] = await Promise.all([getItems(), getSettings()])
  const cases = items.filter((i) => i.kind === 'caseStudy' && (!i.status || i.status === 'live')).slice(0, 3)
  const img = imageUrl(s.teams?.image, 1400)
  return (
    <>
      <section className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-6 pb-20 pt-16 md:px-10 md:pt-20">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6">
          <Eyebrow>For teams</Eyebrow>
          <h1 className="display text-[clamp(2.8rem,5.4vw,4.4rem)]">
            Service systems for the people <i className="text-oxblood">your customers meet.</i>
          </h1>
          <p className="max-w-[34rem] text-[1.15rem] leading-[1.65] text-ink-soft">
            {s.teams?.text ||
              'The guides, checklists and rituals that let staff answer once, consistently, and spend their judgment where it matters.'}
          </p>
          <a href="#inquire" className="btn-pill btn-oxblood mt-2 self-start">
            Start a conversation
          </a>
        </div>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="" className="h-[clamp(320px,42vw,540px)] min-w-0 flex-[1_1_380px] rounded-[16px] object-cover" />
        )}
      </section>

      <section className="border-y border-line bg-paper">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-3 md:px-10">
          {OFFERS.map((o, k) => (
            <div key={o.title} className="flex flex-col gap-4">
              <span className="font-serif text-[1rem] text-oxblood">0{k + 1}</span>
              <h2 className="font-serif text-[1.8rem] leading-[1.12]">{o.title}</h2>
              <p className="text-[1rem] leading-[1.7] text-ink-soft">{o.text}</p>
              <Link href={o.href} className="mt-1 text-[0.95rem] text-oxblood hover:text-oxblood-deep">
                See an example →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-10">
        <Eyebrow className="mb-4">How it works</Eyebrow>
        <ol className="grid gap-10 md:grid-cols-4">
          {[
            ['A conversation', 'What your customers or residents keep asking, and where your team loses time.'],
            ['A look at the moment', 'I walk the experience as your customer does and find the friction.'],
            ['The system', 'Guides, templates, checklists and owners, built to fit how your team already works.'],
            ['Handover', 'Your team runs it. I check in once it has had a few weeks to settle.'],
          ].map(([t, d], k) => (
            <li key={t} className="flex flex-col gap-2 border-t border-ink pt-5">
              <span className="text-[0.85rem] text-ink-soft">Step {k + 1}</span>
              <span className="font-serif text-[1.45rem]">{t}</span>
              <span className="text-[0.95rem] leading-relaxed text-ink-soft">{d}</span>
            </li>
          ))}
        </ol>
      </section>

      {cases.length > 0 && !isShopKind(cases[0].kind) && (
        <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10">
          <p className="eyebrow mb-8 border-t border-line pt-14 text-ink-soft">From the work</p>
          <div className="grid gap-10 md:grid-cols-3">
            {cases.map((c) => (
              <JournalCard key={c._id} item={c} />
            ))}
          </div>
        </section>
      )}

      <InquirySection
        title="Tell me about your team."
        line="Your customers, your building or agency, and what keeps coming up. I reply personally, usually within two days."
        interests={['A program for my team', 'Resident experience', 'An operations fix', 'Something else']}
        detailLabel="What keeps coming up"
      />
    </>
  )
}
