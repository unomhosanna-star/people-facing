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

export const settings = defineType({
  name: 'settings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({name: 'eyebrow', title: 'Home: small label', type: 'string'}),
    defineField({name: 'headline', title: 'Home: headline', type: 'string'}),
    defineField({name: 'subline', title: 'Home: line under the headline', type: 'string'}),
    defineField({name: 'heroImage', title: 'Home: flower / hero image', type: 'image', options: {hotspot: true}}),
    sideCard('systemsCard', 'Service systems card'),
    sideCard('careCard', 'Care & gathering card'),
    defineField({name: 'announcement', title: 'Announcement bar (optional)', type: 'string'}),
    defineField({name: 'about', title: 'About page', type: 'array', of: [{type: 'block'}]}),
    defineField({name: 'linkedin', title: 'LinkedIn URL', type: 'url'}),
    defineField({name: 'email', title: 'Contact email', type: 'string'}),
    defineField({name: 'seoDescription', title: 'Description for Google and link previews', type: 'text', rows: 2}),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
