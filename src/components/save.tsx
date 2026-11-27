'use client'

import {useCallback, useSyncExternalStore} from 'react'
import {Icon} from './icons'

// Saved items live in this browser for now. When accounts arrive, this is the one
// place to swap for a database call.
const KEY = 'pf:saved'
const listeners = new Set<() => void>()

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}
let cache: string[] | null = null
const snapshot = () => (cache ??= read())
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      fn()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('storage', onStorage)
  }
}
const EMPTY: string[] = []

export function useSaved() {
  const saved = useSyncExternalStore(subscribe, snapshot, () => EMPTY)
  const toggle = useCallback((id: string) => {
    const cur = read()
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur]
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {}
    cache = next
    listeners.forEach((l) => l())
  }, [])
  return {saved, toggle}
}

export function SaveButton({id, title, className = '', variant = 'icon'}: {id: string; title: string; className?: string; variant?: 'icon' | 'button'}) {
  const {saved, toggle} = useSaved()
  const on = saved.includes(id)
  const label = on ? `Remove ${title} from Saved` : `Save ${title}`
  if (variant === 'button')
    return (
      <button type="button" onClick={() => toggle(id)} aria-pressed={on} className={`btn btn-ghost ${className}`}>
        <Icon.bookmark size={16} filled={on} className={on ? 'text-oxblood' : ''} />
        {on ? 'Saved' : 'Save'}
      </button>
    )
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={on}
      title={on ? 'Saved' : 'Save'}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(id)
      }}
      className={`grid h-8 w-8 place-items-center rounded-full bg-paper/85 backdrop-blur transition hover:bg-paper ${on ? 'text-oxblood' : 'text-ink'} ${className}`}
    >
      <Icon.bookmark size={16} filled={on} />
    </button>
  )
}
