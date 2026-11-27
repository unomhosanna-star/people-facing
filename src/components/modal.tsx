'use client'

import {useRouter} from 'next/navigation'
import {useEffect, useRef} from 'react'
import {Icon} from './icons'

/** Opens an item over the page you were on: scroll inside, click outside or press Esc to close. */
export function Sheet({children, href}: {children: React.ReactNode; href: string}) {
  const router = useRouter()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && router.back()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [router])

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[3px] animate-fade" onClick={() => router.back()} />
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center sm:items-stretch sm:p-5 lg:p-8">
        <div
          ref={panel}
          tabIndex={-1}
          className="pointer-events-auto relative flex h-[94dvh] w-full max-w-[1180px] flex-col overflow-hidden rounded-t-[22px] bg-cream shadow-lift outline-none animate-sheet sm:h-auto sm:rounded-[22px]"
        >
          <div className="flex items-center gap-2 border-b border-line bg-cream/90 px-4 py-3 backdrop-blur sm:px-6">
            <button onClick={() => router.back()} className="btn btn-ghost !px-3 !py-1.5 text-sm" aria-label="Close">
              <Icon.close size={16} /> Close
            </button>
            <a href={href} className="ml-auto flex items-center gap-1.5 text-sm text-ink-soft hover:text-oxblood">
              Open full page <Icon.external size={14} />
            </a>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-16 pt-8 sm:px-10 lg:px-14">{children}</div>
        </div>
      </div>
    </div>
  )
}
