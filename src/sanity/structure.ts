import type {StructureResolver} from 'sanity/structure'
import {KINDS, SIDES} from '../lib/taxonomy'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('People Facing')
    .items([
      S.listItem().title('Inquiries').id('inquiries').child(S.documentTypeList('inquiry').title('Inquiries').defaultOrdering([{field: 'receivedAt', direction: 'desc'}])),
      S.divider(),
      S.listItem().title('Everything').id('all').child(S.documentTypeList('item').title('Everything').defaultOrdering([{field: 'publishedAt', direction: 'desc'}])),
      S.divider(),
      ...SIDES.map((side) =>
        S.listItem()
          .title(side.label)
          .id(`side-${side.value}`)
          .child(
            S.documentList()
              .title(side.label)
              .filter('_type == "item" && side == $side')
              .params({side: side.value})
              .initialValueTemplates([])
          )
      ),
      S.divider(),
      ...KINDS.map((k) =>
        S.listItem()
          .title(k.plural)
          .id(`kind-${k.value}`)
          .child(
            S.documentList()
              .title(k.plural)
              .apiVersion('2025-10-01')
              .filter('_type == "item" && kind == $kind')
              .params({kind: k.value})
              .initialValueTemplates([S.initialValueTemplateItem('item-by-kind', {kind: k.value})])
          )
      ),
      S.divider(),
      S.listItem().title('Site settings').id('settings').child(S.document().schemaType('settings').documentId('settings')),
    ])
