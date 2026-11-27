'use client'

import dynamic from 'next/dynamic'

// The dashboard only ever runs in the browser, which keeps it out of the server bundle.
const Studio = dynamic(() => import('./studio'), {
  ssr: false,
  loading: () => <p style={{padding: 32, fontFamily: 'system-ui'}}>Opening your dashboard…</p>,
})

export function StudioLoader() {
  return <Studio />
}
