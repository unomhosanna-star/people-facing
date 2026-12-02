'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {createContext, useContext, useEffect, useState} from 'react'
import {Icon, Mark} from './icons'
import {SearchPalette, type SearchEntry} from './search'
import {useSaved} from './save'

// The paths people take through People Facing.
const EXPLORE = [
  {key: 'home', href: '/', label: 'Home', icon: Icon.home},
  {key: 'residential', href: '/residential', label: 'Residential', icon: Icon.compass},
  {key: 'gatherings', href: '/gatherings', label: 'Gatherings', icon: Icon.user},
  {key: 'kits', href: '/kits', label: 'Kits', icon: Icon.card},
  {key: 'library', href: '/library', label: 'Library', icon: Icon.library},
]

const SearchCtx = createContext<() => void>(() => {})
export const useOpenSearch = () => useContext(SearchCtx)

function isActive(path: string, href: string) {
  if (href === '/') return path === '/'
  return path === href || path.startsWith(href + '/')
}

const itemClass = (on: boolean) =>
  `flex items-center justify-between gap-2 border-b border-rule py-2.5 font-serif text-[1.18rem] leading-tight transition ${
    on ? 'text-oxblood' : 'text-ink hover:text-cobalt'
  }`
const subClass = (on: boolean) =>
  `flex items-baseline justify-between gap-2 py-1.5 pl-3 font-serif text-[0.98rem] transition ${on ? 'text-oxblood' : 'text-ink hover:text-cobalt'}`

export function Shell({
  children,
  modal,
  index,
  announcement,
  labels = {},
  links = {},
  callLine,
}: {
  children: React.ReactNode
  modal: React.ReactNode
  index: SearchEntry[]
  announcement?: string
  labels?: Record<string, string>
  links?: {linkedin?: string; youtube?: string; email?: string}
  callLine?: string
}) {
  const NAV = EXPLORE.map((n) => ({...n, label: labels[n.key] || n.label}))
  const path = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const {saved} = useSaved()

  // Tools and demos come from the dashboard: anything that's a tool or product build and ready to try.
  const tools = index.filter((i) => (i.kind === 'tool' || i.kind === 'build') && (i.status === 'live' || i.status === 'beta'))
  const callHref = links.email ? `mailto:${links.email}` : '/about'

  useEffect(() => setMenuOpen(false), [path])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((o) => !o)
      }
      if (e.key === '/' && !(e.target as HTMLElement)?.closest('input,textarea,[contenteditable]')) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const rail = (
    <div className="site-menu flex flex-1 flex-col gap-7">
      <nav aria-label="Explore" className="flex flex-col border-t border-rule">
        {NAV.map(({href, label}) => {
          const on = isActive(path, href)
          return (
            <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={itemClass(on)}>
              <span>{label}</span>
              {on && <span aria-hidden="true" className="text-[0.9rem]">–</span>}
            </Link>
          )
        })}
      </nav>

      <nav aria-label="Tools and demos" className="flex flex-col">
        <Link href="/tools" aria-current={path === '/tools' ? 'page' : undefined} className={`${itemClass(path === '/tools')} border-t border-rule`}>
          <span>{labels.tools || 'Tools & demos'}</span>
          <span aria-hidden="true" className="text-[0.9rem]">+</span>
        </Link>
        <div className="flex flex-col py-1.5">
          {tools.map((t) => {
            const href = `/library/${t.slug}`
            const on = isActive(path, href)
            return (
              <Link key={t.id} href={href} aria-current={on ? 'page' : undefined} className={subClass(on)}>
                <span className="min-w-0 flex-1 truncate">{t.title}</span>
                <span className="text-[0.78rem] text-ink-soft">{t.kind === 'build' ? 'Demo' : t.status === 'beta' ? 'Beta' : 'Live'}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      <div className="mt-auto flex flex-col gap-3 bg-oxblood px-5 py-5 text-cream">
        <p className="font-serif text-[1.05rem] leading-snug">{callLine || 'Want it built into your operation?'}</p>
        <a href={callHref} className="more more-light self-start text-[0.95rem]">Book a call</a>
      </div>
    </div>
  )

  return (
    <SearchCtx.Provider value={() => setSearchOpen(true)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <div className="min-h-dvh lg:grid lg:grid-cols-[232px_1fr]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-r border-rule bg-ivory px-6 pb-6 pt-7 lg:flex">
          <Link href="/" className="mb-9 flex items-center gap-2 text-oxblood" aria-label="People Facing, home">
            <Mark size={20} />
            <span className="font-serif text-[1.3rem] leading-none tracking-tight">People Facing</span>
          </Link>
          {rail}
        </aside>

        <div className="min-w-0">
          {announcement ? (
            <div className="bg-oxblood px-4 py-2 text-center text-[0.8rem] tracking-wide text-cream">{announcement}</div>
          ) : null}
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-rule bg-ivory/90 px-4 backdrop-blur-md sm:px-6 lg:px-16">
            <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Icon.menu />
            </button>
            <Link href="/" className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 text-oxblood lg:hidden" aria-label="People Facing, home">
              <Mark size={20} />
              <span className="font-serif text-[1.35rem] leading-none">People Facing</span>
            </Link>
            <button
              onClick={() => setSearchOpen(true)}
              className="ml-auto hidden w-full max-w-sm items-center gap-2.5 border border-rule bg-panel px-3 py-1.5 text-left font-serif text-[0.92rem] text-ink-soft transition hover:border-cobalt sm:flex lg:ml-0"
            >
              <Icon.search size={16} />
              <span className="flex-1">Search systems, kits, case studies…</span>
              <kbd className="rounded border border-stone px-1.5 py-0.5 font-sans text-[0.7rem]">⌘K</kbd>
            </button>
            <button onClick={() => setSearchOpen(true)} className="ml-auto grid h-10 w-10 place-items-center rounded-full hover:bg-sand sm:hidden" aria-label="Search">
              <Icon.search />
            </button>
            <Link href="/saved" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-sand sm:ml-auto" aria-label={`Saved (${saved.length})`}>
              <Icon.bookmark filled={saved.length > 0} className={saved.length ? 'text-oxblood' : ''} />
            </Link>
          </header>

          <main id="main" className="min-w-0 overflow-x-clip px-5 pb-16 pt-8 sm:px-8 lg:px-16 lg:pb-20 lg:pt-12">
            {children}
          </main>
          <footer className="border-t border-rule px-5 pb-12 pt-14 text-center font-serif sm:px-8 lg:px-16">
            <div className="mx-auto flex max-w-[460px] flex-col items-center gap-4">
              <Link href="/" className="flex items-center gap-1.5 text-oxblood" aria-label="People Facing, home">
                <Mark size={20} />
                <span className="text-[1.4rem] leading-none">People Facing</span>
              </Link>
              <p className="text-[0.92rem] text-ink-soft">The business of serving people well.</p>
              <p className="text-[0.86rem] text-ink-soft">© {new Date().getFullYear()} People Facing. All rights reserved.</p>
              {links.email && (
                <a href={`mailto:${links.email}?subject=Keep%20me%20posted`} className="more mt-2 text-[0.95rem]">Keep up with new systems</a>
              )}
              <div className="flex gap-2.5">
                {links.linkedin && (
                  <a href={links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="grid h-8 w-8 place-items-center rounded-full bg-ink text-ivory hover:bg-cobalt"><Icon.linkedin size={14} /></a>
                )}
                {links.youtube && (
                  <a href={links.youtube} target="_blank" rel="noopener" aria-label="YouTube" className="grid h-8 w-8 place-items-center rounded-full bg-ink text-ivory hover:bg-cobalt"><Icon.play size={13} /></a>
                )}
              </div>
              <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[0.86rem] underline underline-offset-4">
                <Link href="/about" className="hover:text-cobalt">About</Link>
                <Link href="/library" className="hover:text-cobalt">Library</Link>
                <Link href="/tools" className="hover:text-cobalt">Tools &amp; demos</Link>
                {links.email && <a href={`mailto:${links.email}`} className="hover:text-cobalt">Contact</a>}
              </nav>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink/30 animate-fade" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[min(380px,92vw)] flex-col overflow-y-auto bg-ivory px-7 py-5 animate-sheet">
            <div className="mb-6 flex items-center justify-between px-2">
              <span className="flex items-center gap-1.5 text-oxblood">
                <Mark size={20} />
                <span className="font-serif text-[1.35rem]">People Facing</span>
              </span>
              <button onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand" aria-label="Close menu">
                <Icon.close />
              </button>
            </div>
            {rail}
          </div>
        </div>
      )}

      {modal}
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} index={index} />
    </SearchCtx.Provider>
  )
}
