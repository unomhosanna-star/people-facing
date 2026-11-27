/** Turns an ordinary share link into something that can be shown inside a page. */
export function toEmbed(raw: string): {src: string; kind: 'video' | 'frame'} {
  let url: URL
  try {
    url = new URL(raw, 'https://hosannaunom.com')
  } catch {
    return {src: raw, kind: 'frame'}
  }
  const h = url.hostname.replace(/^www\./, '')
  if (h === 'youtube.com' || h === 'm.youtube.com') {
    const id = url.searchParams.get('v') || url.pathname.split('/').pop()
    return {src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`, kind: 'video'}
  }
  if (h === 'youtu.be') return {src: `https://www.youtube-nocookie.com/embed${url.pathname}?rel=0`, kind: 'video'}
  if (h === 'vimeo.com') return {src: `https://player.vimeo.com/video${url.pathname}`, kind: 'video'}
  if (h === 'loom.com') return {src: raw.replace('/share/', '/embed/'), kind: 'video'}
  if (h === 'figma.com') return {src: `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(raw)}`, kind: 'frame'}
  if (h === 'canva.com' && !url.searchParams.has('embed')) {
    url.searchParams.set('embed', '')
    return {src: url.toString().replace('embed=', 'embed'), kind: 'frame'}
  }
  return {src: url.origin === 'https://hosannaunom.com' ? url.pathname + url.search : raw, kind: 'frame'}
}

export const isDirectVideo = (u?: string) => !!u && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(u)
