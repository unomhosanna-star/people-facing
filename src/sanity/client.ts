import {createClient} from 'next-sanity'
import {createImageUrlBuilder} from '@sanity/image-url'
import {apiVersion, dataset, projectId, sanityConfigured} from './env'

export const client = sanityConfigured
  ? createClient({projectId, dataset, apiVersion, useCdn: true, perspective: 'published'})
  : null

const builder = sanityConfigured ? createImageUrlBuilder({projectId, dataset}) : null

type Img = {_seedSrc?: string; asset?: {_ref?: string; _id?: string; url?: string}} | null | undefined

/** Works for uploaded images (Sanity) and for the built-in launch images. */
export function imageUrl(img: Img, width = 1200): string | null {
  if (!img) return null
  if (img._seedSrc) return img._seedSrc
  if (!img.asset || !builder) return null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return builder.image(img as any).width(width).fit('max').auto('format').quality(82).url()
}
