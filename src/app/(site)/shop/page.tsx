import {getItems} from '@/lib/content'
import {isShopKind} from '@/lib/taxonomy'
import {Eyebrow, ProductCard} from '@/components/site/cards'
import {InquirySection} from '@/components/site/inquiry'

export const dynamic = 'force-dynamic'
export const metadata = {title: 'Shop'}

export default async function Shop() {
  const items = (await getItems()).filter((i) => isShopKind(i.kind))
  const ready = items.filter((i) => !i.status || i.status === 'live' || i.status === 'beta')
  const coming = items.filter((i) => !ready.includes(i))
  return (
    <>
      <section className="mx-auto max-w-[1280px] px-6 pb-12 pt-16 md:px-10 md:pt-20">
        <Eyebrow>The collection</Eyebrow>
        <h1 className="display mt-5 max-w-[16ch] text-[clamp(3rem,5.6vw,4.6rem)]">
          Thoughtful things, <i className="text-oxblood">ready to give.</i>
        </h1>
        <p className="mt-6 max-w-[36rem] text-[1.15rem] leading-[1.65] text-ink-soft">
          Kits assembled by hand, and guides and tools you can use yourself. Each one is tested on a real delivery before it’s here.
        </p>
      </section>
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-10">
        <div className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {ready.map((i, k) => (
            <ProductCard key={i._id} item={i} priority={k < 3} />
          ))}
        </div>
        {coming.length > 0 && (
          <div className="mt-24 border-t border-line pt-14">
            <p className="eyebrow mb-8 text-ink-soft">In the works</p>
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {coming.map((i) => (
                <li key={i._id} className="flex flex-col gap-1.5">
                  <span className="font-serif text-[1.35rem] text-ink">{i.title}</span>
                  {i.summary && <span className="text-[0.95rem] leading-relaxed text-ink-soft">{i.summary}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
      <InquirySection />
    </>
  )
}
