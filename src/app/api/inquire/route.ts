import {NextResponse} from 'next/server'
import {createClient} from 'next-sanity'
import {apiVersion, dataset, projectId} from '@/sanity/env'

/**
 * Receives the site's inquiry forms.
 * 1. Saves each inquiry in the dashboard (needs SANITY_API_WRITE_TOKEN).
 * 2. Emails it to you (needs RESEND_API_KEY; sent to INQUIRY_TO, or the address in Site settings).
 * Either one is enough for the form to work; with neither, it says so instead of pretending.
 */

const clean = (v: unknown, max = 2000) => String(v ?? '').trim().slice(0, max)
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]!)

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ok: false, error: 'Bad request'}, {status: 400})
  }
  // Bots fill the hidden field; people never see it.
  if (clean(body.company)) return NextResponse.json({ok: true})

  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    interest: clean(body.interest, 200),
    option: clean(body.option, 120),
    neededBy: clean(body.neededBy, 40),
    message: clean(body.message, 4000),
    page: clean(body.page, 200),
  }
  if (!data.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
    return NextResponse.json({ok: false, error: 'Please add your name and a valid email.'}, {status: 422})
  }

  const token = process.env.SANITY_API_WRITE_TOKEN
  const resendKey = process.env.RESEND_API_KEY
  const to = process.env.INQUIRY_TO || 'unomhosanna@gmail.com'
  let saved = false
  let emailed = false

  if (token && projectId) {
    try {
      const client = createClient({projectId, dataset, apiVersion, token, useCdn: false})
      await client.create({_type: 'inquiry', status: 'New', receivedAt: new Date().toISOString(), ...data})
      saved = true
    } catch (e) {
      console.error('Saving inquiry failed', e)
    }
  }

  if (resendKey) {
    const rows = Object.entries(data)
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5e5650">${esc(k)}</td><td style="padding:4px 0">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json'},
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM || 'People Facing <onboarding@resend.dev>',
          to: [to],
          reply_to: data.email,
          subject: `New inquiry: ${data.interest || 'People Facing'} — ${data.name}`,
          html: `<div style="font-family:Georgia,serif;color:#292421"><h2 style="font-weight:400">New inquiry</h2><table>${rows}</table><p style="color:#5e5650">Reply to this email to answer ${esc(data.name)} directly.</p></div>`,
        }),
      })
      emailed = r.ok
      if (!r.ok) console.error('Inquiry email failed', r.status, await r.text())
    } catch (e) {
      console.error('Inquiry email failed', e)
    }
  }

  if (!saved && !emailed) {
    return NextResponse.json(
      {ok: false, error: `The form isn't connected yet. Please email ${to} directly.`},
      {status: 503},
    )
  }
  return NextResponse.json({ok: true})
}
