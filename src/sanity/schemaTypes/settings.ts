import {defineField, defineType} from 'sanity'

const sideCard = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      {name: 'eyebrow', type: 'string', title: 'Small label'},
      {name: 'headline', type: 'string'},
      {name: 'line', type: 'string', title: 'Line under the headline'},
      {name: 'image', type: 'image', options: {hotspot: true}},
    ],
  })

const pageCopy = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    options: {collapsible: true, collapsed: true},
    fields: [
      {name: 'eyebrow', type: 'string', title: 'Small label'},
      {name: 'title', type: 'string', title: 'Heading'},
      {name: 'line', type: 'string', title: 'Line under the heading'},
    ],
  })

const SECTION_NAMES = [
  ['systemsCaseStudies', 'Service systems: case studies'],
  ['systemsBuilds', 'Service systems: product builds & tools'],
  ['systemsEssays', 'Service systems: essays'],
  ['systemsWatch', 'Service systems: videos'],
  ['systemsResources', 'Service systems: workbooks & resources'],
  ['careApps', 'Care: apps & templates'],
  ['careGatherings', 'Care: gatherings, recipes & kits'],
  ['careWatch', 'Care: watch & read'],
  ['recentlyAdded', 'Home: recently added'],
]

export const settings = defineType({
  name: 'settings',
  title: 'Site settings',
  type: 'document',
  groups: [
    {name: 'home', title: 'Home page', default: true},
    {name: 'pages', title: 'Page headings'},
    {name: 'about', title: 'About & contact'},
  ],
  fields: [
    defineField({group: 'home', name: 'eyebrow', title: 'Home: small label', type: 'string'}),
    defineField({group: 'home', name: 'headline', title: 'Home: headline', type: 'string'}),
    defineField({group: 'home', name: 'subline', title: 'Home: line under the headline', type: 'string'}),
    defineField({group: 'home', name: 'heroImage', title: 'Home: flower / hero image', type: 'image', options: {hotspot: true}}),
    defineField({
      group: 'home',
      name: 'promises',
      title: 'Home: three promises under the hero',
      type: 'array',
      of: [{type: 'object', name: 'promise', fields: [{name: 'title', type: 'string'}, {name: 'line', type: 'string'}]}],
      validation: (r) => r.max(3),
    }),
    defineField({
      group: 'home',
      name: 'teams',
      title: 'Home: For teams section',
      type: 'object',
      fields: [
        {name: 'eyebrow', type: 'string', title: 'Small label'},
        {name: 'title', type: 'string'},
        {name: 'text', type: 'text', rows: 3},
        {name: 'points', type: 'array', of: [{type: 'string'}]},
        {name: 'image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      group: 'home',
      name: 'inquiry',
      title: 'Inquiry section (every page)',
      type: 'object',
      fields: [{name: 'title', type: 'string'}, {name: 'line', type: 'text', rows: 2}],
    }),
    {...sideCard('systemsCard', 'Service systems card (also the top of the Service systems page)'), group: 'home'},
    {...sideCard('careCard', 'Care & gathering card (also the top of the Care page)'), group: 'home'},
    {...pageCopy('libraryPage', 'Library page'), group: 'pages'},
    {...pageCopy('caseStudiesPage', 'Case studies page'), group: 'pages'},
    {...pageCopy('toolsPage', 'Tools & apps page'), group: 'pages'},
    {...pageCopy('templatesPage', 'Templates page'), group: 'pages'},
    {...pageCopy('videosPage', 'Videos page'), group: 'pages'},
    {...pageCopy('savedPage', 'Saved page'), group: 'pages'},
    defineField({
      name: 'navLabels',
      title: 'Menu labels',
      type: 'object',
      group: 'pages',
      options: {collapsible: true, collapsed: true},
      fields: [
        ['home', 'Home'], ['systems', 'Service systems'], ['care', 'Care & gathering'], ['library', 'Library'],
        ['caseStudies', 'Case studies'], ['tools', 'Tools & apps'], ['templates', 'Templates'], ['videos', 'Videos'], ['saved', 'Saved'],
      ].map(([name, title]) => ({name, title, type: 'string'})),
    }),
    defineField({
      name: 'sectionNames',
      title: 'Section headings',
      type: 'object',
      group: 'pages',
      options: {collapsible: true, collapsed: true},
      fields: SECTION_NAMES.map(([name, title]) => ({name, title, type: 'string'})),
    }),
    defineField({
      name: 'unfinishedMessage',
      title: 'Message on things that are in development',
      type: 'text',
      rows: 2,
      group: 'pages',
    }),
    defineField({group: 'home', name: 'announcement', title: 'Announcement bar (optional)', type: 'string'}),
    defineField({group: 'about', name: 'about', title: 'About page', type: 'array', of: [{type: 'block'}]}),
    defineField({
      group: 'about',
      name: 'resume',
      title: 'Résumé (shown at /resume)',
      type: 'array',
      of: [{type: 'block', styles: [{title: 'Normal', value: 'normal'}, {title: 'Section heading', value: 'h2'}, {title: 'Sub-heading', value: 'h3'}]}],
    }),
    defineField({group: 'about', name: 'youtube', title: 'YouTube channel URL', type: 'url'}),
    defineField({group: 'about', name: 'linkedin', title: 'LinkedIn URL', type: 'url'}),
    defineField({group: 'about', name: 'email', title: 'Contact email', type: 'string'}),
    defineField({group: 'about', name: 'seoDescription', title: 'Description for Google and link previews', type: 'text', rows: 2}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
