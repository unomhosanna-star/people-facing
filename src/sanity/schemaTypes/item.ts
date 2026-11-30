import {defineArrayMember, defineField, defineType} from 'sanity'
import {KINDS, SIDES, STATUSES, TOPICS} from '../../lib/taxonomy'

const show = (...kinds: string[]) => ({document}: {document?: Record<string, unknown>}) =>
  !kinds.includes(String(document?.kind ?? ''))

export const item = defineType({
  name: 'item',
  title: 'Library item',
  type: 'document',
  groups: [
    {name: 'main', title: 'Main', default: true},
    {name: 'content', title: 'Writing & media'},
    {name: 'files', title: 'Files, links & selling'},
    {name: 'details', title: 'Details'},
    {name: 'shop', title: 'Shop page'},
  ],
  fields: [
    defineField({
      name: 'kind',
      title: 'What is it?',
      type: 'string',
      group: 'main',
      options: {list: KINDS.map((k) => ({title: k.label, value: k.value})), layout: 'dropdown'},
      validation: (r) => r.required(),
    }),
    defineField({name: 'title', type: 'string', group: 'main', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      title: 'Web address',
      description: 'Click Generate. This becomes hosannaunom.com/library/…',
      type: 'slug',
      group: 'main',
      options: {source: 'title', maxLength: 80},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'side',
      title: 'Which side of the suite?',
      type: 'string',
      group: 'main',
      options: {list: SIDES.map((s) => ({title: s.label, value: s.value})), layout: 'radio'},
      initialValue: 'systems',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'topic',
      title: 'Topic',
      description: 'Groups journal entries and products (care, resident experience, operations, gatherings, hospitality).',
      type: 'string',
      group: 'main',
      options: {list: TOPICS.map((t) => ({title: t.label, value: t.value})), layout: 'radio'},
    }),
    defineField({
      name: 'summary',
      title: 'One-line summary',
      description: 'Shown on cards and in link previews. Keep it to a sentence or two.',
      type: 'text',
      rows: 3,
      group: 'main',
    }),
    defineField({
      name: 'cover',
      title: 'Cover image',
      type: 'image',
      group: 'main',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Describe the image (for screen readers)', type: 'string'})],
    }),
    defineField({
      name: 'status',
      type: 'string',
      group: 'main',
      options: {list: STATUSES.map((s) => ({title: s.label, value: s.value})), layout: 'radio'},
      initialValue: 'live',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date',
      type: 'datetime',
      group: 'main',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'featured',
      title: 'Feature on the home page',
      type: 'boolean',
      group: 'main',
      initialValue: false,
    }),

    // Writing & media
    defineField({
      name: 'body',
      title: 'Writing',
      description:
        'Headings (H2) become sections with an "On this page" list. Use the + button to add images, videos, embeds, downloads, expandable notes and swipe cards.',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Section heading', value: 'h2'},
            {title: 'Sub-heading', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          marks: {
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [{name: 'href', type: 'string', title: 'URL (or /library/… for another item)'}],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            {name: 'alt', type: 'string', title: 'Describe the image'},
            {name: 'caption', type: 'string'},
          ],
        }),
        defineArrayMember({type: 'embed'}),
        defineArrayMember({type: 'download'}),
        defineArrayMember({type: 'toggle'}),
        defineArrayMember({type: 'swipe'}),
        defineArrayMember({type: 'callout'}),
      ],
    }),
    defineField({
      name: 'video',
      title: 'Main video',
      description: 'Paste a YouTube, Vimeo or Loom link, or upload a short video file.',
      type: 'object',
      group: 'content',
      fields: [
        {name: 'url', type: 'url', title: 'Video link'},
        {name: 'file', type: 'file', title: 'Or upload a video', options: {accept: 'video/*'}},
        {name: 'duration', type: 'string', title: 'Length (e.g. 6 min)'},
      ],
    }),
    defineField({
      name: 'embedUrl',
      title: 'Live demo / app link',
      description: 'For tools and product demos: a link that can be shown inside the page (an app, Figma, Canva, a hosted demo).',
      type: 'url',
      group: 'content',
      validation: (r) => r.uri({allowRelative: true, scheme: ['http', 'https']}),
    }),

    // Files, links & selling
    defineField({
      name: 'downloads',
      title: 'Downloads',
      description: 'Workbooks, playbooks, printables, templates. Each gets a download button.',
      type: 'array',
      group: 'files',
      of: [defineArrayMember({type: 'download'})],
    }),
    defineField({
      name: 'templateUrl',
      title: 'Canva (or other) template link',
      description: 'People get a "Use this template" button that opens their own copy.',
      type: 'url',
      group: 'files',
    }),
    defineField({
      name: 'access',
      title: 'Free or paid?',
      type: 'string',
      group: 'files',
      options: {list: [{title: 'Free', value: 'free'}, {title: 'Paid', value: 'paid'}], layout: 'radio'},
      initialValue: 'free',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      description: 'As it should appear, e.g. $12',
      type: 'string',
      group: 'files',
      hidden: ({document}) => document?.access !== 'paid',
    }),
    defineField({
      name: 'buyUrl',
      title: 'Checkout link',
      description: 'Paste a Stripe Payment Link, Lemon Squeezy, Gumroad or Shopify link.',
      type: 'url',
      group: 'files',
      hidden: ({document}) => document?.access !== 'paid',
    }),
    defineField({
      name: 'cta',
      title: 'Extra button',
      description: 'Optional: any other link you want as a button (e.g. "Open the demo").',
      type: 'object',
      group: 'files',
      fields: [
        {name: 'label', type: 'string'},
        {name: 'url', type: 'string', title: 'URL'},
      ],
    }),

    // Details
    defineField({
      name: 'facts',
      title: 'Quick facts',
      type: 'object',
      group: 'details',
      hidden: show('caseStudy', 'build'),
      fields: [
        {name: 'role', type: 'string'},
        {name: 'when', type: 'string'},
        {name: 'setting', type: 'string'},
        {name: 'scope', type: 'string'},
      ],
    }),
    defineField({
      name: 'highlights',
      title: 'Highlight numbers',
      description: 'Up to four numbers shown at the top, e.g. 62% / renewal rate, up from the low teens',
      type: 'array',
      group: 'details',
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'value', type: 'string'},
            {name: 'label', type: 'string'},
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
    // Shop page
    defineField({
      name: 'format',
      title: 'Physical or digital?',
      type: 'string',
      group: 'shop',
      options: {list: [{title: 'Physical (assembled and delivered)', value: 'physical'}, {title: 'Digital (download or link)', value: 'digital'}, {title: 'Service (by conversation)', value: 'service'}], layout: 'radio'},
    }),
    defineField({
      name: 'gallery',
      title: 'More photos',
      type: 'array',
      group: 'shop',
      of: [defineArrayMember({type: 'image', options: {hotspot: true}, fields: [{name: 'alt', type: 'string', title: 'Describe the image'}]})],
    }),
    defineField({
      name: 'options',
      title: 'Sizes or versions',
      description: 'For example Essential and Considered. Each has its own price and list of what is inside.',
      type: 'array',
      group: 'shop',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'option',
          fields: [
            {name: 'name', type: 'string'},
            {name: 'price', type: 'string', title: 'Price (as shown, e.g. From $45)'},
            {name: 'note', type: 'string', title: 'One line about this option'},
            {name: 'includes', type: 'array', title: 'What is inside', of: [{type: 'string'}]},
          ],
          preview: {select: {title: 'name', subtitle: 'price'}},
        }),
      ],
    }),
    defineField({name: 'personalNote', title: 'The personal detail (callout)', type: 'text', rows: 3, group: 'shop'}),
    defineField({name: 'deliveryNote', title: 'Small print under the buttons', type: 'string', group: 'shop'}),
    defineField({
      name: 'panels',
      title: 'Details (open and close)',
      type: 'array',
      group: 'shop',
      of: [defineArrayMember({type: 'object', name: 'panel', fields: [{name: 'title', type: 'string'}, {name: 'body', type: 'text', rows: 4}], preview: {select: {title: 'title'}}})],
    }),
    defineField({
      name: 'feature',
      title: 'Feature section',
      description: 'An optional section under the product, like the note on the Sympathy Kit.',
      type: 'object',
      group: 'shop',
      fields: [
        {name: 'eyebrow', type: 'string', title: 'Small label'},
        {name: 'title', type: 'string'},
        {name: 'text', type: 'text', rows: 4},
        {name: 'card', type: 'text', rows: 8, title: 'Card text (shown like a handwritten note)'},
      ],
    }),
    defineField({name: 'inquire', title: 'Show the inquiry form', type: 'boolean', group: 'shop', initialValue: true}),
    defineField({name: 'tags', type: 'array', group: 'details', of: [{type: 'string'}], options: {layout: 'tags'}}),
    defineField({
      name: 'related',
      title: 'Related items',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'reference', to: [{type: 'item'}]})],
    }),
    defineField({
      name: 'order',
      title: 'Sort order (optional)',
      description: 'Lower numbers show first. Leave empty to sort by date.',
      type: 'number',
      group: 'details',
    }),
  ],
  orderings: [
    {title: 'Newest', name: 'newest', by: [{field: 'publishedAt', direction: 'desc'}]},
    {title: 'Title', name: 'title', by: [{field: 'title', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', kind: 'kind', status: 'status', media: 'cover'},
    prepare({title, kind, status, media}) {
      const k = KINDS.find((x) => x.value === kind)?.label ?? kind
      const s = STATUSES.find((x) => x.value === status)?.label
      return {title, subtitle: [k, s && s !== 'Live' ? s : null].filter(Boolean).join(' · '), media}
    },
  },
})
