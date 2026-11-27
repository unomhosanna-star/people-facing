import {defineArrayMember, defineField, defineType} from 'sanity'

const simpleText = defineField({
  name: 'body',
  type: 'array',
  of: [defineArrayMember({type: 'block', styles: [{title: 'Normal', value: 'normal'}], lists: [{title: 'Bullet', value: 'bullet'}]})],
})

export const embed = defineType({
  name: 'embed',
  title: 'Embed (video, demo, Figma, Canva…)',
  type: 'object',
  fields: [
    defineField({name: 'url', title: 'Link', type: 'url', validation: (r) => r.required()}),
    defineField({name: 'title', type: 'string'}),
    defineField({
      name: 'aspect',
      title: 'Shape',
      type: 'string',
      options: {list: [
        {title: 'Wide (video)', value: '16/9'},
        {title: 'Standard', value: '4/3'},
        {title: 'Tall (app / phone)', value: '9/16'},
        {title: 'Full app window', value: 'app'},
      ]},
      initialValue: '16/9',
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'url'}, prepare: ({title, subtitle}) => ({title: title || 'Embed', subtitle})},
})

export const download = defineType({
  name: 'download',
  title: 'Download',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Button text', type: 'string', initialValue: 'Download'}),
    defineField({name: 'file', type: 'file', title: 'Upload a file'}),
    defineField({name: 'url', type: 'string', title: 'Or link to a file'}),
    defineField({name: 'note', type: 'string', title: 'Small note (e.g. PDF · 12 pages)'}),
  ],
  preview: {select: {title: 'label', subtitle: 'note'}},
})

export const toggle = defineType({
  name: 'toggle',
  title: 'Expandable note',
  type: 'object',
  fields: [defineField({name: 'title', type: 'string', validation: (r) => r.required()}), simpleText],
  preview: {select: {title: 'title'}, prepare: ({title}) => ({title: `▸ ${title}`})},
})

export const swipe = defineType({
  name: 'swipe',
  title: 'Swipe cards',
  type: 'object',
  fields: [
    defineField({
      name: 'cards',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          {name: 'title', type: 'string'},
          {name: 'text', type: 'text', rows: 3},
        ],
        preview: {select: {title: 'title', subtitle: 'text'}},
      })],
    }),
  ],
  preview: {select: {cards: 'cards'}, prepare: ({cards}) => ({title: `Swipe cards (${cards?.length ?? 0})`})},
})

export const callout = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [defineField({name: 'text', type: 'text', rows: 3, validation: (r) => r.required()})],
  preview: {select: {title: 'text'}},
})
