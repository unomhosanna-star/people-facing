// One place that defines what kinds of things live in People Facing.
// Adding a new kind here adds it to the publishing dashboard and the Library filters.

export const KINDS = [
  {value: 'caseStudy', label: 'Case study', plural: 'Case studies', verb: 'Read'},
  {value: 'build', label: 'Product build', plural: 'Product builds', verb: 'Explore'},
  {value: 'essay', label: 'Essay', plural: 'Essays', verb: 'Read'},
  {value: 'video', label: 'Video', plural: 'Videos', verb: 'Watch'},
  {value: 'tool', label: 'Tool', plural: 'Tools & apps', verb: 'Use'},
  {value: 'workbook', label: 'Workbook', plural: 'Workbooks', verb: 'Download'},
  {value: 'template', label: 'Template', plural: 'Templates', verb: 'Customize'},
  {value: 'gathering', label: 'Gathering', plural: 'Gatherings', verb: 'Explore'},
  {value: 'recipe', label: 'Recipe', plural: 'Recipes', verb: 'Cook'},
  {value: 'product', label: 'Product', plural: 'Products', verb: 'Shop'},
  {value: 'resource', label: 'Resource', plural: 'Resources', verb: 'Open'},
] as const

export type Kind = (typeof KINDS)[number]['value']

export const SIDES = [
  {
    value: 'systems',
    label: 'Service delivery systems',
    short: 'Service systems',
  },
  {
    value: 'care',
    label: 'Care, gatherings & everyday hospitality',
    short: 'Care & gathering',
  },
] as const

export type Side = (typeof SIDES)[number]['value']

export const STATUSES = [
  {value: 'live', label: 'Live'},
  {value: 'beta', label: 'Beta'},
  {value: 'inDevelopment', label: 'In development'},
  {value: 'comingSoon', label: 'Coming soon'},
] as const

export type Status = (typeof STATUSES)[number]['value']

export const kindLabel = (k?: string) => KINDS.find((x) => x.value === k)?.label ?? 'Resource'
export const kindVerb = (k?: string) => KINDS.find((x) => x.value === k)?.verb ?? 'Open'
export const statusLabel = (s?: string) => STATUSES.find((x) => x.value === s)?.label ?? ''

// ---- The shop and the journal ----
// What people can get from People Facing (physical kits, digital products, tools) lives in the Shop.
// Everything written about the work lives in the Journal.
export const SHOP_KINDS = ['product', 'workbook', 'template', 'tool', 'recipe', 'build'] as const
export const isShopKind = (k?: string) => (SHOP_KINDS as readonly string[]).includes(String(k))
export const hrefFor = (i: {kind?: string; slug: string}) => (isShopKind(i.kind) ? `/shop/${i.slug}` : `/journal/${i.slug}`)

export const TOPICS = [
  {value: 'care', label: 'Care'},
  {value: 'resident', label: 'Resident experience'},
  {value: 'operations', label: 'Operations'},
  {value: 'gatherings', label: 'Gatherings'},
  {value: 'hospitality', label: 'Hospitality'},
] as const
export const topicLabel = (t?: string) => TOPICS.find((x) => x.value === t)?.label ?? ''
