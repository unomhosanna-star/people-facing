'use client'

import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {apiVersion, dataset, projectId} from './src/sanity/env'
import {schemaTypes} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'
import {importTool} from './src/sanity/import-tool'

export default defineConfig({
  basePath: '/studio',
  name: 'people-facing',
  title: 'People Facing',
  projectId: projectId || 'missing',
  dataset,
  schema: {
    types: schemaTypes,
    // Settings is a single document: no "create new" for it.
    templates: (prev) => [
      ...prev.filter((t) => t.schemaType !== 'settings'),
      {
        id: 'item-by-kind',
        title: 'Library item of a kind',
        schemaType: 'item',
        parameters: [{name: 'kind', type: 'string'}],
        value: ({kind}: {kind: string}) => ({
          kind,
          side: ['template', 'gathering', 'recipe', 'product'].includes(kind) ? 'care' : 'systems',
        }),
      },
    ],
  },
  document: {
    actions: (prev, ctx) => (ctx.schemaType === 'settings' ? prev.filter((a) => !['duplicate', 'delete', 'unpublish'].includes(String(a.action))) : prev),
    productionUrl: async (prev, {document}) => {
      const slug = (document as {slug?: {current?: string}})?.slug?.current
      return slug ? `${window.location.origin}/library/${slug}` : prev
    },
  },
  plugins: [structureTool({structure}), importTool(), visionTool({defaultApiVersion: apiVersion})],
})
