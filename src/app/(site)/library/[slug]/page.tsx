import {notFound, redirect} from 'next/navigation'
import {getItem} from '@/lib/content'
import {hrefFor} from '@/lib/taxonomy'

export const dynamic = 'force-dynamic'

/** Old /library/… links go to the item's new home in the shop or the journal. */
export default async function OldLibraryLink({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const item = await getItem(slug)
  if (!item) notFound()
  redirect(hrefFor(item))
}
