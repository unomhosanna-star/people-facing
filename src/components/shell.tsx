'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {createContext, useContext, useEffect, useState} from 'react'
import {Icon, Mark} from './icons'
import {SearchPalette, type SearchEntry} from './search'
import {useSaved} from './save'

const NAV_BASE = [
  {key: 'home', href: '/', label: 'Home', icon: Icon.home},
  {key: 'systems', href: '/systems', label: 'Service systems', icon: Icon.compass},
  {key: 'care', href: '/care', label: 'Care & gathering', icon: Icon.card},
  {key: 'library', href: '/library', label: 'Library', icon: Icon.library},
  {key: 'caseStudies', href: '/case-studies', label: 'Case studies', icon: Icon.file},
  {key: 'tools', href: '/tools', label: 'Tools & apps', icon: Icon.layers},
  {key: 'templates', href: '/templates', label: 'Templates', icon: Icon.card},
  {key: 'videos', href: '/videos', label: 'Videos', icon: Icon.play},
  {key: 'saved', href: '/saved', label: 'Saved', icon: Icon.bookmark},
]

const SearchCtx = createContext<() => void>(() => {})
export const useOpenSearch = () => useContext(SearchCtx)

function isActive(path: string, href: string) {
  if (href === '/') return path === '/'
  return path === href || path.startsWith(href + '/')
}

// Shown in the menu. The other pages (case studies, tools, templates, videos) still exist
// and are reached through the Library filters and links.
const MENU = ['home', 'systems', 'care', 'library', 'saved']
const BOTTOM = ['home', 'systems', 'care', 'library']

export function Shell({children, modal, index, announcement, labels = {}, links = {}}: {children: React.ReactNode; modal: React.ReactNode; index: SearchEntry[]; announcement?: string; labels?: Record<string, string>; links?: {linkedin?: string; youtube?: string}}) {
  const ALL = NAV_BASE.map((n) => ({...n, label: labels[n.key] || n.label}))
  const NAV = ALL.filter((n) => MENU.includes(n.key))
  const path = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const {saved} = useSaved()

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
    <nav aria-label="Main" className="flex flex-col gap-0.5">
      {NAV.map(({href, label, icon: I}) => {
        const on = isActive(path, href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={on ? 'page' : undefined}
            className={`group flex items-center gap-3 rounded-[10px] px-3 py-2 text-[0.92rem] transition ${
              on ? 'bg-oxblood text-cream' : 'text-ink-soft hover:bg-sand hover:text-ink'
            }`}
          >
            <I size={18} />
            <span>{label}</span>
            {href === '/saved' && saved.length > 0 && (
              <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-cobalt px-1.5 text-[0.68rem] font-semibold tabular-nums text-white">{saved.length}</span>
            )}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <SearchCtx.Provider value={() => setSearchOpen(true)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <div className="min-h-dvh lg:grid lg:grid-cols-[232px_1fr]">
        {/* Desktop rail */}
        <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-cream px-4 pb-6 pt-6 lg:flex">
          <Link href="/" className="mb-8 flex items-center gap-2 px-2 text-oxblood" aria-label="People Facing, home">
            <Mark size={26} />
            <span className="font-serif text-[1.45rem] leading-none tracking-tight">People Facing</span>
          </Link>
          {rail}
          <div className="mt-auto px-3 text-xs text-ink-soft">
            <Link href="/about" className="hover:text-oxblood">About</Link>
          </div>
        </aside>

        <div className="min-w-0">
          {announcement ? (
            <div className="bg-oxblood px-4 py-2 text-center text-[0.8rem] tracking-wide text-cream">{announcement}</div>
          ) : null}
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line/70 bg-cream/85 px-4 backdrop-blur-md sm:px-6 lg:px-10">
            <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Icon.menu />
            </button>
            <Link href="/" className="flex items-center gap-2 text-oxblood lg:hidden" aria-label="People Facing, home">
              <Mark size={22} />
              <span className="font-serif text-xl leading-none">People Facing</span>
            </Link>
            <button
              onClick={() => setSearchOpen(true)}
              className="ml-auto hidden w-full max-w-md items-center gap-3 rounded-full border border-stone bg-paper/70 px-4 py-2 text-left text-sm text-ink-soft transition hover:border-cobalt sm:flex lg:ml-0"
            >
              <Icon.search size={16} />
              <span className="flex-1">Search the suite…</span>
              <kbd className="rounded border border-stone px-1.5 py-0.5 font-sans text-[0.7rem]">⌘K</kbd>
            </button>
            <button onClick={() => setSearchOpen(true)} className="ml-auto grid h-10 w-10 place-items-center rounded-full hover:bg-sand sm:hidden" aria-label="Search">
              <Icon.search />
            </button>
            <Link href="/saved" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-sand sm:ml-auto" aria-label={`Saved (${saved.length})`}>
              <Icon.bookmark filled={saved.length > 0} className={saved.length ? 'text-oxblood' : ''} />
            </Link>
          </header>

          <main id="main" className="min-w-0 overflow-x-clip px-4 pb-24 pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-8">
            {children}
          </main>
          <footer className="border-t border-line px-4 py-8 text-sm text-ink-soft sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-serif text-lg text-oxblood">People Facing</span>
              <Link href="/about" className="hover:text-oxblood">About</Link>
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
          <div className="absolute inset-y-0 left-0 flex w-[min(320px,86vw)] flex-col bg-cream px-4 py-5 shadow-lift animate-sheet">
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
            <Link href="/about" className="mt-auto px-3 text-sm text-ink-soft">About</Link>
          </div>
        </div>
      )}

      {/* Mobile bottom bar */}
      <nav aria-label="Quick" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        {ALL.filter((n) => BOTTOM.includes(n.key)).map(({href, label, icon: I}) => {
          const on = isActive(path, href)
          return (
            <Link key={href} href={href} className={`flex flex-col items-center gap-0.5 py-2 text-[0.68rem] ${on ? 'text-oxblood' : 'text-ink-soft'}`}>
              <I size={20} />
              {label.split(/ |&/)[0]}
            </Link>
          )
        })}
      </nav>

      {modal}
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} index={index} />
    </SearchCtx.Provider>
  )
}
