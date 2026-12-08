import { hero, links, seo } from './content'

/*
 * Builds what search engines and link previews read: the tags in the page's
 * head, robots.txt and the sitemap. Every word comes from content.ts.
 */

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const absolute = (path: string) => new URL(path, seo.siteUrl).href

/** A file the browser should start fetching before it has read the styles. */
export type Preload = { href: string; as: 'font' | 'image'; type: string }

/* The facts about me, in the format search engines read (schema.org). */
function structuredData(builtAt: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absolute('/'),
    name: seo.title,
    description: seo.description,
    inLanguage: 'en',
    dateModified: builtAt,
    mainEntity: {
      '@type': 'Person',
      '@id': absolute('/#person'),
      name: hero.fullName,
      alternateName: seo.person.alternateName,
      givenName: seo.person.givenName,
      familyName: seo.person.familyName,
      jobTitle: hero.title,
      description: hero.line,
      url: absolute('/'),
      image: absolute(hero.photo.src),
      email: links.email,
      worksFor: { '@type': 'Organization', name: seo.person.employer },
      address: { '@type': 'PostalAddress', addressCountry: seo.person.country },
      knowsLanguage: seo.person.languages,
      sameAs: [links.linkedin, links.github],
    },
  }
}

export function headTags(builtAt: string, preload: Preload[] = []): string {
  const image = absolute(seo.image.src)
  const tags = [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}" />`,
    `<meta name="author" content="${escape(hero.fullName)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${absolute('/')}" />`,

    `<meta property="og:type" content="profile" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:site_name" content="${escape(seo.siteName)}" />`,
    `<meta property="og:url" content="${absolute('/')}" />`,
    `<meta property="og:title" content="${escape(seo.title)}" />`,
    `<meta property="og:description" content="${escape(seo.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="${seo.image.width}" />`,
    `<meta property="og:image:height" content="${seo.image.height}" />`,
    `<meta property="og:image:alt" content="${escape(seo.image.alt)}" />`,
    `<meta property="profile:first_name" content="${escape(seo.person.givenName)}" />`,
    `<meta property="profile:last_name" content="${escape(seo.person.familyName)}" />`,

    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(seo.title)}" />`,
    `<meta name="twitter:description" content="${escape(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escape(seo.image.alt)}" />`,

    ...preload.map(
      (file) =>
        `<link rel="preload" href="${file.href}" as="${file.as}" type="${file.type}"` +
        (file.as === 'font' ? ' crossorigin />' : ' fetchpriority="high" />'),
    ),

    // "<" is written as a code so nothing in the text can close the script tag.
    `<script type="application/ld+json">${JSON.stringify(structuredData(builtAt)).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.join('\n    ')
}

export const robotsTxt = () => `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`

export const sitemapXml = (builtAt: string) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `  <url>\n    <loc>${absolute('/')}</loc>\n    <lastmod>${builtAt.slice(0, 10)}</lastmod>\n  </url>\n` +
  `</urlset>\n`
