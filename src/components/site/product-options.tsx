'use client'
import {useState} from 'react'

type Option = {name?: string; price?: string; note?: string; includes?: string[]}

/** Size pills that switch the price and the "What's inside" list. */
export function ProductOptions({options, fallbackPrice}: {options: Option[]; fallbackPrice?: string}) {
  const [i, setI] = useState(0)
  const cur = options[i] ?? {}
  return (
    <div className="flex flex-col gap-6">
      <p className="text-[1.25rem] text-ink">{cur.price || fallbackPrice}</p>
      {options.length > 1 && (
        <div className="flex flex-col gap-3">
          <span className="eyebrow text-ink">Choose a size</span>
          <div role="radiogroup" aria-label="Size" className="flex flex-wrap gap-2.5">
            {options.map((o, k) => (
              <button
                key={o.name ?? k}
                type="button"
                role="radio"
                aria-checked={k === i}
                onClick={() => setI(k)}
                className={`rounded-full border px-5 py-3 text-[0.95rem] transition-colors ${
                  k === i ? 'border-ink bg-ink text-cream' : 'border-stone bg-transparent text-ink hover:border-ink'
                }`}
              >
                {o.name}
              </button>
            ))}
          </div>
          {cur.note && <p className="text-[0.9rem] text-ink-soft">{cur.note}</p>}
        </div>
      )}
      {cur.includes?.length ? (
        <div className="flex flex-col gap-3 border-t border-line pt-6">
          <span className="eyebrow text-ink">What’s inside</span>
          <ul className="flex flex-col gap-2.5">
            {cur.includes.map((x) => (
              <li key={x} className="flex items-baseline gap-3 text-[1rem] leading-relaxed">
                <span aria-hidden="true" className="h-[7px] w-[7px] flex-none -translate-y-[2px] rounded-full bg-oxblood" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
