'use client'

import {useOpenSearch} from './shell'
import {Icon} from './icons'

export function SearchBar({placeholder = 'Search the suite (systems, tools, templates, case studies…)'}: {placeholder?: string}) {
  const open = useOpenSearch()
  return (
    <button
      onClick={open}
      className="group flex w-full max-w-xl items-center gap-3 rounded-2xl border border-stone bg-paper/80 px-5 py-4 text-left text-ink-soft shadow-card backdrop-blur transition hover:border-oxblood"
    >
      <Icon.search />
      <span className="flex-1 truncate">{placeholder}</span>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-oxblood text-cream transition group-hover:translate-x-0.5">
        <Icon.arrow size={15} />
      </span>
    </button>
  )
}
