import type {Metadata, Viewport} from 'next'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/figtree'
import './globals.css'

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://hosannaunom.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {default: 'People Facing — The business of serving people well', template: '%s · People Facing'},
  description: 'Service delivery systems for residential and experiential teams, built from real work and free to use.',
  openGraph: {siteName: 'People Facing', type: 'website', images: ['/og.png']},
  twitter: {card: 'summary_large_image'},
  icons: {icon: '/favicon.svg'},
}

export const viewport: Viewport = {themeColor: '#f5efe6'}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
