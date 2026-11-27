export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-10-01'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'xs9c81c7'
export const sanityConfigured = Boolean(projectId)
