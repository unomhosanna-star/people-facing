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
  {value: 'product', label: 'Kit', plural: 'Kits', verb: 'Use'},
  {value: 'resource', label: 'Resource', plural: 'Resources', verb: 'Open'},
] as const

export type Kind = (typeof KINDS)[number]['value']

export const SIDES = [
  // The stored values stay the same so existing dashboard content keeps working.
  {value: 'systems', label: 'Residential', short: 'Residential', href: '/residential'},
  {value: 'care', label: 'Gatherings', short: 'Gatherings', href: '/gatherings'},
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

export const sideHref = (side?: string) => SIDES.find((x) => x.value === side)?.href ?? '/library'
