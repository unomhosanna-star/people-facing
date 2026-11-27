import {StudioLoader} from './studio-loader'

export const dynamic = 'force-static'
export const metadata = {title: 'People Facing · Dashboard', robots: {index: false}}
export const viewport = {width: 'device-width', initialScale: 1, viewportFit: 'cover'}

export default function StudioPage() {
  return <StudioLoader />
}
