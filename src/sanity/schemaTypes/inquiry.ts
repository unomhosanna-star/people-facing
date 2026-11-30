import {defineField, defineType} from 'sanity'

/** Inquiries sent from the site's forms. Created by /api/inquire; read and updated here. */
export const inquiry = defineType({
  name: 'inquiry',
  title: 'Inquiry',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      type: 'string',
      options: {list: ['New', 'Replied', 'Became an order', 'Closed'], layout: 'radio'},
      initialValue: 'New',
    }),
    defineField({name: 'name', type: 'string', readOnly: true}),
    defineField({name: 'email', type: 'string', readOnly: true}),
    defineField({name: 'interest', title: 'Interested in', type: 'string', readOnly: true}),
    defineField({name: 'option', title: 'Size or version', type: 'string', readOnly: true}),
    defineField({name: 'neededBy', title: 'Needed by', type: 'string', readOnly: true}),
    defineField({name: 'message', type: 'text', rows: 6, readOnly: true}),
    defineField({name: 'page', title: 'Sent from', type: 'string', readOnly: true}),
    defineField({name: 'receivedAt', title: 'Received', type: 'datetime', readOnly: true}),
    defineField({name: 'notes', title: 'Your notes', type: 'text', rows: 4}),
  ],
  orderings: [{title: 'Newest', name: 'newest', by: [{field: 'receivedAt', direction: 'desc'}]}],
  preview: {
    select: {title: 'name', subtitle: 'interest', status: 'status'},
    prepare: ({title, subtitle, status}) => ({title: title || 'Inquiry', subtitle: [status, subtitle].filter(Boolean).join(' · ')}),
  },
})
