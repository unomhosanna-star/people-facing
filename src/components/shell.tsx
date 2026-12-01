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
const BOTTOM = ['home', 'residential', 'gatherings', 'library']

const SearchCtx = createContext<() => void>(() => {})
export const useOpenSearch = () => useContext(SearchCtx)

function isActive(path: string, href: string) {
  if (href === '/') return path === '/'
  return path === href || path.startsWith(href + '/')
}

const itemClass = (on: boolean) =>
  `flex items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 text-[0.88rem] transition ${
    on ? 'bg-blush font-medium text-oxblood' : 'text-ink hover:bg-sand'
  }`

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
    <div className="flex flex-1 flex-col gap-6">
      <nav aria-label="Explore" className="flex flex-col gap-0.5">
        <p className="mb-1.5 px-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">Explore</p>
        {NAV.map(({href, label, icon: I}) => {
          const on = isActive(path, href)
          return (
            <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={itemClass(on)}>
              <I size={15} />
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>

      <nav aria-label="Tools and demos" className="flex flex-col gap-0.5 border-t border-line pt-6">
        <p className="mb-1.5 px-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">{labels.tools || 'Tools & demos'}</p>
        {tools.map((t) => {
          const href = `/library/${t.slug}`
          const on = isActive(path, href)
          return (
            <Link key={t.id} href={href} aria-current={on ? 'page' : undefined} className={itemClass(on)}>
              <span className="min-w-0 flex-1 truncate">{t.title}</span>
              <span className={`text-[0.68rem] font-semibold ${on ? 'text-oxblood' : 'text-ink-soft'}`}>{t.kind === 'build' ? 'Demo' : t.status === 'beta' ? 'Beta' : 'Live'}</span>
            </Link>
          )
        })}
        <Link href="/tools" className="px-2.5 py-1.5 text-[0.82rem] text-ink-soft hover:text-cobalt">
          All tools →
        </Link>
      </nav>

      <div className="mt-auto flex flex-col gap-2.5 rounded-[12px] bg-ink p-4 text-cream">
        <p className="font-serif text-[1rem] leading-snug">{callLine || 'Want it built into your operation?'}</p>
        <a href={callHref} className="rounded-full bg-cobalt px-3 py-2 text-center text-[0.82rem] font-medium text-white transition hover:bg-[#0f2ad6]">
          Book a call
        </a>
      </div>
    </div>
  )

  return (
    <SearchCtx.Provider value={() => setSearchOpen(true)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <div className="min-h-dvh lg:grid lg:grid-cols-[208px_1fr]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-r border-line bg-paper px-3.5 pb-5 pt-6 lg:flex">
          <Link href="/" className="mb-7 flex items-center gap-2 px-2 text-oxblood" aria-label="People Facing, home">
            <Mark size={20} />
            <span className="font-serif text-[1.15rem] leading-none tracking-tight">People Facing</span>
          </Link>
          {rail}
        </aside>

        <div className="min-w-0">
          {announcement ? (
            <div className="bg-oxblood px-4 py-2 text-center text-[0.8rem] tracking-wide text-cream">{announcement}</div>
          ) : null}
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-cream/85 px-4 backdrop-blur-md sm:px-6 lg:px-16">
            <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Icon.menu />
            </button>
            <Link href="/" className="flex items-center gap-2 text-oxblood lg:hidden" aria-label="People Facing, home">
              <Mark size={22} />
              <span className="font-serif text-xl leading-none">People Facing</span>
            </Link>
            <button
              onClick={() => setSearchOpen(true)}
              className="ml-auto hidden w-full max-w-sm items-center gap-2.5 rounded-full border border-stone bg-paper/70 px-3.5 py-1.5 text-left text-[0.82rem] text-ink-soft transition hover:border-cobalt sm:flex lg:ml-0"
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

          <main id="main" className="min-w-0 overflow-x-clip px-5 pb-24 pt-8 sm:px-8 lg:px-16 lg:pb-20 lg:pt-12">
            {children}
          </main>
          <footer className="border-t border-line px-5 py-8 text-[0.82rem] text-ink-soft sm:px-8 lg:px-16">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-serif text-lg text-oxblood">People Facing</span>
              <Link href="/about" className="hover:text-oxblood">About</Link>
              {links.email && <a href={`mailto:${links.email}`} className="hover:text-oxblood">{links.email}</a>}
              {links.linkedin && <a href={links.linkedin} target="_blank" rel="noopener" className="hover:text-oxblood">LinkedIn</a>}
              {links.youtube && <a href={links.youtube} target="_blank" rel="noopener" className="hover:text-oxblood">YouTube</a>}
              <span className="ml-auto">© {new Date().getFullYear()}</span>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink/30 animate-fade" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[min(320px,86vw)] flex-col overflow-y-auto bg-paper px-4 py-5 shadow-lift animate-sheet">
            <div className="mb-6 flex items-center justify-between px-2">
              <span className="flex items-center gap-2 text-oxblood">
                <Mark size={24} />
                <span className="font-serif text-2xl">People Facing</span>
              </span>
              <button onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand" aria-label="Close menu">
                <Icon.close />
              </button>
            </div>
            {rail}
          </div>
        </div>
      )}

      {/* Mobile bottom bar */}
      <nav aria-label="Quick" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        {NAV.filter((n) => BOTTOM.includes(n.key)).map(({href, label, icon: I}) => {
          const on = isActive(path, href)
          return (
            <Link key={href} href={href} className={`flex flex-col items-center gap-0.5 py-2 text-[0.68rem] ${on ? 'text-oxblood' : 'text-ink-soft'}`}>
              <I size={20} />
              {label}
            </Link>
          )
        })}
      </nav>

      {modal}
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} index={index} />
    </SearchCtx.Provider>
  )
}
