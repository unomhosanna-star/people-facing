import type {Metadata, Viewport} from 'next'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/figtree'
import './globals.css'

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://hosannaunom.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {default: 'People Facing — A hospitality suite', template: '%s · People Facing'},
  description: 'A hospitality suite exploring better service delivery systems at both the macro and micro scale.',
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
