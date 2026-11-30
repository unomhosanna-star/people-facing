'use client'
import {useState} from 'react'

type Props = {
  title?: string
  line?: string
  interests?: string[]
  defaultInterest?: string
  options?: string[]
  askDate?: boolean
  detailLabel?: string
}

const field =
  'w-full border-0 border-b border-blush/80 bg-transparent py-2.5 text-[1.05rem] text-cream placeholder:text-blush/50 focus:border-cream focus:outline-none'

/** The oxblood inquiry band. Posts to /api/inquire, which saves it to the dashboard and emails you. */
export function InquirySection({
  title = 'Tell me who you’re caring for.',
  line = 'A kit for one family, a program for your team, or something that doesn’t exist yet. I reply personally, usually within two days.',
  interests = ['The Sympathy Kit', 'A program for my team', 'Something else'],
  defaultInterest,
  options,
  askDate = false,
  detailLabel = 'A little about the moment',
}: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const r = await fetch('/api/inquire', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...data, page: window.location.pathname}),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || !j.ok) throw new Error(j.error || 'Something went wrong. Please try again.')
      setState('sent')
    } catch (err) {
      setError((err as Error).message)
      setState('error')
    }
  }

  const [head, tail] = splitLast(title)

  return (
    <section id="inquire" className="scroll-mt-20 bg-oxblood text-cream">
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-16 px-6 py-24 md:px-10 md:py-28">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <p className="eyebrow text-blush">Inquire</p>
          <h2 className="text-[clamp(2.6rem,4.6vw,3.6rem)] font-light leading-[1.02]">
            {head} <i>{tail}</i>
          </h2>
          <p className="max-w-[30rem] text-[1.05rem] leading-[1.7] text-blush">{line}</p>
        </div>

        {state === 'sent' ? (
          <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-center gap-3" role="status">
            <p className="font-serif text-[2rem] font-light">Thank you.</p>
            <p className="text-[1.05rem] leading-[1.7] text-blush">Your note is with me. I’ll reply personally, usually within two days.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid min-w-0 flex-[1_1_480px] grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-[0.85rem] text-blush">
              Name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="flex flex-col gap-2 text-[0.85rem] text-blush">
              Email
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className={`flex flex-col gap-2 text-[0.85rem] text-blush ${options?.length || askDate ? '' : 'sm:col-span-2'}`}>
              I’m interested in
              <select name="interest" defaultValue={defaultInterest} className={`${field} [&>option]:text-ink`}>
                {interests.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </label>
            {options?.length ? (
              <label className="flex flex-col gap-2 text-[0.85rem] text-blush">
                Size
                <select name="option" className={`${field} [&>option]:text-ink`}>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                  <option>Not sure yet</option>
                </select>
              </label>
            ) : null}
            {askDate && (
              <label className="flex flex-col gap-2 text-[0.85rem] text-blush">
                Needed by
                <input name="neededBy" type="date" className={`${field} [color-scheme:dark]`} />
              </label>
            )}
            <label className="flex flex-col gap-2 text-[0.85rem] text-blush sm:col-span-2">
              {detailLabel}
              <textarea name="message" rows={3} className={`${field} resize-none`} />
            </label>
            <label className="sr-only" aria-hidden="true">
              Company
              <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
            <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
              <button type="submit" disabled={state === 'sending'} className="btn-pill bg-cream text-oxblood hover:bg-paper disabled:opacity-60">
                {state === 'sending' ? 'Sending…' : 'Send inquiry'}
              </button>
              {state === 'error' && (
                <p role="alert" className="text-[0.95rem] text-blush">
                  {error}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

/** Puts the last two words of a heading in italics, the house style. */
function splitLast(s: string): [string, string] {
  const words = s.trim().split(' ')
  if (words.length < 4) return [s, '']
  return [words.slice(0, -2).join(' '), words.slice(-2).join(' ')]
}
