// Builds src/content/seed.json: the launch content in the same shape the publishing
// dashboard (Sanity) stores it. Used (1) to show the site before Sanity is connected
// and (2) by the "Import launch content" button inside the Studio.
// Source: the case files from the previous site (scripts/legacy), converted as-is.
import {writeFileSync, mkdirSync} from 'node:fs'
import {SEED} from './legacy/seed.mjs'
import {WORK, RESUME} from './legacy/fallback.mjs'

let n = 0
const key = () => `k${(n++).toString(36)}`
const slugify = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const fixUrl = (u) =>
  u
    .replace('https://hosannaunom.com/curbwyse-demo.html', '/library/curbwyse')
    .replace(/^https:\/\/hosannaunom\.com/, '')

function spans(rich, markDefs) {
  return rich.map((r) => {
    const marks = []
    if (r.annotations?.bold) marks.push('strong')
    if (r.annotations?.italic) marks.push('em')
    if (r.text?.link?.url) {
      const k = key()
      markDefs.push({_key: k, _type: 'link', href: fixUrl(r.text.link.url)})
      marks.push(k)
    }
    return {_type: 'span', _key: key(), text: r.text?.content ?? r.plain_text ?? '', marks}
  })
}

function block(style, rich, extra = {}) {
  const markDefs = []
  return {_type: 'block', _key: key(), style, markDefs, children: spans(rich, markDefs), ...extra}
}

const plain = (rich) => rich.map((r) => r.text?.content ?? '').join('')

function convert(blocks) {
  const out = []
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i]
    const d = b[b.type]
    switch (b.type) {
      case 'heading_2':
        out.push(block('h2', d.rich_text))
        break
      case 'heading_3':
        out.push(block('h3', d.rich_text))
        break
      case 'paragraph': {
        if (plain(d.rich_text).trim() === '[swipe]') {
          const cards = []
          while (blocks[i + 1]?.type === 'bulleted_list_item') {
            const r = blocks[++i].bulleted_list_item.rich_text
            const bold = r.filter((x) => x.annotations?.bold).map((x) => x.text.content).join('').trim()
            const rest = r.filter((x) => !x.annotations?.bold).map((x) => x.text.content).join('').trim()
            cards.push({_key: key(), title: bold.replace(/[.:]$/, ''), text: rest})
          }
          out.push({_type: 'swipe', _key: key(), cards})
        } else if (plain(d.rich_text).trim()) {
          out.push(block('normal', d.rich_text))
        }
        break
      }
      case 'bulleted_list_item':
        out.push(block('normal', d.rich_text, {listItem: 'bullet', level: 1}))
        break
      case 'toggle':
        out.push({
          _type: 'toggle',
          _key: key(),
          title: plain(d.rich_text),
          body: convert(d.children ?? []),
        })
        break
      case 'image': {
        const url = d.external?.url ?? d.file?.url
        const file = url.split('/').pop()
        const caption = plain(d.caption ?? [])
        out.push({_type: 'image', _key: key(), _seedSrc: `/seed/${file}`, alt: caption, caption})
        break
      }
    }
  }
  return out
}

// Very small HTML -> Portable Text converter for the résumé (h2, h3, p, ul/li, strong, em).
function htmlToPT(html) {
  const out = []
  const inline = (frag) => {
    const markDefs = []
    const children = []
    const re = /<(strong|em|b|i)>(.*?)<\/\1>|([^<]+)|<[^>]+>/g
    let m
    while ((m = re.exec(frag))) {
      const dec = (t) => t.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      if (m[1]) children.push({_type: 'span', _key: key(), text: dec(m[2].replace(/<[^>]+>/g, '')), marks: [/^(strong|b)$/.test(m[1]) ? 'strong' : 'em']})
      else if (m[3]) children.push({_type: 'span', _key: key(), text: dec(m[3]), marks: []})
    }
    return {markDefs, children: children.length ? children : [{_type: 'span', _key: key(), text: '', marks: []}]}
  }
  const re = /<(h2|h3|p|li)[^>]*>([\s\S]*?)<\/\1>/g
  let m
  while ((m = re.exec(html))) {
    const tag = m[1]
    const style = tag === 'h2' ? 'h2' : tag === 'h3' ? 'h3' : 'normal'
    const b = {_type: 'block', _key: key(), style, ...inline(m[2])}
    if (tag === 'li') Object.assign(b, {listItem: 'bullet', level: 1})
    out.push(b)
  }
  return out
}

const meta = Object.fromEntries(WORK.map((w) => [slugify(w.title), w]))

const docs = []
const order = ['parking-operations', 'the-mailing-list', 'renewal-strategy', 'resident-communications', 'luxury-is-relief-from-vigilance']
const dates = {
  'parking-operations': '2026-10-10T12:00:00Z',
  'renewal-strategy': '2026-10-08T12:00:00Z',
  'the-mailing-list': '2026-10-09T12:00:00Z',
  'resident-communications': '2026-10-13T12:00:00Z',
  'luxury-is-relief-from-vigilance': '2026-10-13T13:00:00Z',
}
order.forEach((slug, idx) => {
  const m = meta[slug]
  const isEssay = m.type === 'Essay'
  const doc = {
    _id: `item-${slug}`,
    _type: 'item',
    kind: isEssay ? 'essay' : 'caseStudy',
    title: m.title,
    slug: {_type: 'slug', current: slug},
    side: 'systems',
    summary: m.summary,
    status: 'live',
    publishedAt: dates[slug],
    featured: idx < 3,
    order: idx + 1,
    tags: m.tags ?? [],
    body: convert(SEED[slug]),
    access: 'free',
  }
  if (!isEssay) {
    doc.facts = {role: m.role, when: m.when, setting: m.where, scope: m.scope}
    if (m.highlights) doc.highlights = m.highlights.map((h) => ({_key: key(), ...h}))
  }
  if (m.download) {
    doc.downloads = [{_key: key(), _type: 'download', label: 'Download the playbook', url: m.download, note: 'PDF'}]
  }
  docs.push(doc)
})

// Product build: Curbwyse
docs.push({
  _id: 'item-curbwyse',
  _type: 'item',
  kind: 'build',
  title: 'Curbwyse',
  slug: {_type: 'slug', current: 'curbwyse'},
  side: 'systems',
  summary:
    'A guest parking demo, with fictional data: one record of every authorized vehicle, where an approved request works as the parking authorization itself.',
  status: 'beta',
  publishedAt: '2026-10-12T12:00:00Z',
  featured: true,
  order: 6,
  tags: ['Product build', 'Parking', 'Automation'],
  embedUrl: '/demos/curbwyse',
  cta: {label: 'Open the demo in a new tab', url: '/demos/curbwyse'},
  access: 'free',
  related: [{_key: key(), _type: 'reference', _ref: 'item-parking-operations'}],
  body: [
    block('normal', [{text: {content: 'This demo grew out of the '}}, {text: {content: 'parking program case study', link: {url: '/library/parking-operations'}}}, {text: {content: '. All the data in it is fictional.'}}]),
  ],
})

// In development: honest placeholders, shown with their status.
const upcoming = [
  ['service-request-diagnostic', 'Service Request Diagnostic', 'tool', 'systems', 'inDevelopment', 'Assess, organize and improve how service requests move from intake to resolution.', '/seed/anthurium.jpg'],
  ['recipe-builder', 'Hosting Recipe Builder', 'tool', 'care', 'inDevelopment', 'Tell it what food you have and who’s coming, and get recipes and ideas for hosting them.', '/seed/lemons.jpg'],
  ['invitation-designs', 'Invitation Designs', 'template', 'care', 'comingSoon', 'Invitations and small programs for gatherings, ready to copy and make your own.', '/seed/calla.jpg'],
  ['conversation-cards', 'Conversation Cards', 'resource', 'care', 'comingSoon', 'Conversation starters for small gatherings, to print or keep on the table.', null],
  ['gathering-ideas', 'Gathering Ideas', 'gathering', 'care', 'comingSoon', 'Ideas for gatherings, from a quiet supper to a full house.', '/seed/orchids.jpg'],
  ['hospitality-kits', 'Hospitality Kits', 'product', 'care', 'comingSoon', 'Small, considered kits for guests: the things people need and rarely think to ask for.', null],
]
upcoming.forEach(([slug, title, kind, side, status, summary, img], i) => {
  const d = {
    _id: `item-${slug}`,
    _type: 'item',
    kind,
    title,
    slug: {_type: 'slug', current: slug},
    side,
    summary,
    status,
    publishedAt: `2026-11-${20 + i}T12:00:00Z`,
    featured: false,
    order: 10 + i,
    tags: [],
    access: 'free',
  }
  if (img) d.cover = {_type: 'image', _seedSrc: img, alt: ''}
  docs.push(d)
})

const settings = {
  _id: 'settings',
  _type: 'settings',
  eyebrow: 'A hospitality suite',
  headline: 'Better service for better outcomes.',
  subline: 'Exploring service delivery systems at both the macro and micro scale.',
  heroImage: {_type: 'image', _seedSrc: '/seed/calla.jpg'},
  systemsCard: {
    eyebrow: 'Service delivery systems',
    headline: 'Hospitality is people-facing.',
    line: 'The systems behind it should be too.',
    image: {_type: 'image', _seedSrc: '/seed/stair.jpg'},
  },
  careCard: {
    eyebrow: 'Care, gatherings & everyday hospitality',
    headline: 'Tools and ideas for showing people they were considered.',
    line: 'We’re all here to make each other’s lives better.',
    image: {_type: 'image', _seedSrc: '/seed/lemons.jpg'},
  },
  about: [
    block('normal', [{text: {content: 'People Facing is a hospitality suite exploring better service delivery systems, at the scale of an organization and at the scale of a dinner table.'}}]),
    block('normal', [{text: {content: 'It’s built and written by Hosanna Unom, an operations professional with 7+ years across luxury residential, hospitality, consulting and events. She uses hospitality as a tool for business growth: finding the friction in customer touchpoints, figuring out what’s causing it, and building the processes and tools that fix it.'}}]),
  ],
  resume: htmlToPT(RESUME),
  linkedin: 'https://www.linkedin.com/in/hosannaunom',
  email: 'unomhosanna@gmail.com',
  libraryPage: {eyebrow: 'Explore', title: 'The Library', line: 'Resources, tools and ideas across service and everyday hospitality.'},
  caseStudiesPage: {eyebrow: 'Service delivery systems', title: 'Case studies', line: 'Real problems, how they were solved, and the playbooks that came out of them.'},
  toolsPage: {eyebrow: 'Use', title: 'Tools & apps', line: 'Practical tools to diagnose, design, plan and deliver better experiences.'},
  templatesPage: {eyebrow: 'Customize', title: 'Templates', line: 'Invitations, programs, cards and printables to copy and make your own.'},
  videosPage: {eyebrow: 'Watch', title: 'Videos', line: 'Short lessons, field notes and systems perspectives.'},
  savedPage: {eyebrow: 'Yours', title: 'Saved', line: 'Everything you’ve bookmarked, kept in this browser.'},
  navLabels: {
    home: 'Home', systems: 'Service systems', care: 'Care & gathering', library: 'Library',
    caseStudies: 'Case studies', tools: 'Tools & apps', templates: 'Templates', videos: 'Videos', saved: 'Saved',
  },
  sectionNames: {
    systemsCaseStudies: 'Case studies',
    systemsBuilds: 'Product builds & tools',
    systemsEssays: 'Essays & ideas',
    systemsWatch: 'Watch',
    systemsResources: 'Workbooks & resources',
    careApps: 'Apps & templates',
    careGatherings: 'Gatherings, recipes & kits',
    careWatch: 'Watch & read',
    recentlyAdded: 'Recently added',
  },
  unfinishedMessage: 'This is being built carefully, one piece at a time. Save it and it’ll be waiting for you here when it’s ready.',
  seoDescription: 'A hospitality suite exploring better service delivery systems at both the macro and micro scale.',
}

mkdirSync('src/content', {recursive: true})
writeFileSync('src/content/seed.json', JSON.stringify({items: docs, settings}, null, 1))
console.log(`Wrote ${docs.length} items`)
