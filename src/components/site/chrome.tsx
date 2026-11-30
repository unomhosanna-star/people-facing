import Link from 'next/link'
import {Mark} from '@/components/icons'

const NAV = [
  {href: '/shop', label: 'Shop'},
  {href: '/teams', label: 'For teams'},
  {href: '/journal', label: 'Journal'},
  {href: '/about', label: 'About'},
]

export function Wordmark({size = 'md'}: {size?: 'md' | 'lg'}) {
  return (
    <span className="flex items-center gap-2.5 text-oxblood">
      <Mark size={size === 'lg' ? 34 : 28} />
      <span className={`font-serif leading-none tracking-[-0.02em] ${size === 'lg' ? 'text-[1.75rem]' : 'text-[1.55rem]'}`}>People Facing</span>
    </span>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-4 md:px-10 md:py-5">
        <Link href="/" aria-label="People Facing, home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 text-[0.95rem] md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-ink transition-colors hover:text-oxblood">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="#inquire" className="btn-pill btn-oxblood hidden sm:inline-flex">
            Inquire
          </Link>
          <details className="group relative md:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-stone text-ink" aria-label="Menu">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M2 5h14M2 9h14M2 13h14" />
              </svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-3 flex w-56 flex-col gap-1 rounded-[14px] border border-line bg-paper p-3 shadow-[var(--shadow-lift)]">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-lg px-3 py-2.5 text-ink hover:bg-sand">
                  {n.label}
                </Link>
              ))}
              <Link href="#inquire" className="mt-1 rounded-lg bg-oxblood px-3 py-2.5 text-cream">
                Inquire
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter({email, linkedin, youtube}: {email?: string; linkedin?: string; youtube?: string}) {
  return (
    <footer className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-10 px-6 pb-16 pt-14 text-[0.9rem] text-ink-soft md:px-10">
      <div className="flex max-w-[22rem] flex-col gap-3">
        <span className="font-serif text-[1.5rem] text-oxblood">People Facing</span>
        <span className="leading-relaxed">The business of serving people well. Founded by Hosanna Unom.</span>
      </div>
      <div className="flex flex-wrap gap-14">
        <div className="flex flex-col gap-2.5">
          <span className="eyebrow text-ink">Shop</span>
          <Link href="/shop" className="hover:text-oxblood">All products</Link>
          <Link href="/shop/sympathy-kit" className="hover:text-oxblood">The Sympathy Kit</Link>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="eyebrow text-ink">Studio</span>
          <Link href="/teams" className="hover:text-oxblood">For teams</Link>
          <Link href="/journal" className="hover:text-oxblood">Journal</Link>
          <Link href="/about" className="hover:text-oxblood">About</Link>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="eyebrow text-ink">Contact</span>
          {email && <a href={`mailto:${email}`} className="hover:text-oxblood">{email}</a>}
          {linkedin && <a href={linkedin} target="_blank" rel="noopener" className="hover:text-oxblood">LinkedIn</a>}
          {youtube && <a href={youtube} target="_blank" rel="noopener" className="hover:text-oxblood">YouTube</a>}
        </div>
      </div>
    </footer>
  )
}
