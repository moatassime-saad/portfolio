/*
 * Every word and every media file of the site lives in this file.
 * Components contain no wording: change text here, never in a component.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type MediaItem = {
  id: string
  type: 'photo' | 'video' | 'image' | 'pdf'
  /** Aspect ratio as "width:height". */
  ratio: string
  /** Videos only: the planned length, shown on the placeholder. */
  duration?: string
  /** Exactly what goes in this spot. Shown on the placeholder until the file exists. */
  description: string
  /** Path under /public. Leave empty until the file exists: the placeholder shows instead. */
  file: string
  /** Videos only: a lighter copy of the same video, played on phones and slow connections. Path under /public. */
  small?: string
  /** Videos only: the still shown before play. Path under /public. */
  poster?: string
  /** Where the picture or video comes from, shown in a small label on its corner. */
  source?: string
  /** A spot that will never get a picture: this short word is drawn large in the same box instead. */
  plate?: string
  /** A spot that will never get a picture: these short words are drawn as a numbered grid instead (six fit). */
  modules?: string[]
}

export type Action = {
  id: 'project' | 'cv' | 'linkedin' | 'github'
  label: string
  href: string
  /** Opens in a new tab. */
  external?: boolean
  /** The main button: drawn filled, and twice as wide as the others. */
  primary?: boolean
}

/** A month on the calendar. Year counts on the page are worked out from one. */
export type YearMonth = { year: number; month: number }

export type WayIcon =
  // 02 What I can build for you
  | 'operations'
  | 'integrations'
  | 'automation'
  | 'api'
  | 'tools'
  | 'realtime'
  | 'saas'
  | 'project'
  // 06 Support
  | 'call'
  | 'remote'
  | 'history'
  | 'onboarding'
  | 'demo'
  | 'training'
  | 'article'
  | 'partner'

/**
 * One cell of the two grids of eight cells (chapters 02 and 06): an icon, a
 * two-word label and one short note. A cell with "href" is a link, and is
 * drawn in the accent color.
 */
export type Way = { icon: WayIcon; label: string; note: string; href?: string }

// ---------------------------------------------------------------------------
// Media list: every picture and video on the site.
// To fill a placeholder: put the file in /public/media and set "file" here
// (for example file: '/media/egrow.mp4'). Nothing else changes.
// ---------------------------------------------------------------------------

export const media: MediaItem[] = [
  {
    id: 'hero-photo',
    type: 'photo',
    ratio: '1122:1402',
    description: 'Hero cutout portrait, transparent background',
    file: '/media/Saad_Hero_Cutout.png',
  },
  {
    id: 'cv',
    type: 'pdf',
    ratio: 'A4',
    description: 'The one CV, served as /cv.pdf',
    file: '/cv.pdf',
  },
  {
    id: 'egrow-video',
    type: 'video',
    ratio: '16:9',
    duration: '86s',
    description: 'eGrow.com tour: the order centers, the inbox, AI agents, campaigns and analytics, then the parts I built',
    file: '/media/egrow-1080.mp4',
    small: '/media/egrow-720.mp4',
    poster: '/media/egrow.jpg',
  },
  {
    id: 'automations-video',
    type: 'video',
    ratio: '16:9',
    duration: '97s',
    description: 'eGrow Automations tour: how an integration is defined, how the engine runs an automation, and the AI agent',
    file: '/media/automations-1080.mp4',
    small: '/media/automations-720.mp4',
    poster: '/media/automations.jpg',
  },
  {
    id: 'cms-image',
    type: 'image',
    ratio: '16:9',
    description: 'The modules of the internal CMS: tickets, reports, content, news, ads and search',
    file: '',
    modules: ['Tickets', 'Reports', 'Content', 'News', 'Ads', 'Search'],
  },
  {
    id: 'clothing-video',
    type: 'video',
    ratio: '16:9',
    duration: '59s',
    description: 'Clothing brand system tour: production, warehouse, orders, confirmation, carriers and profit',
    file: '/media/clothing-brand-1080.mp4',
    small: '/media/clothing-brand-720.mp4',
    poster: '/media/clothing-brand.jpg',
  },
  {
    id: 'backgammon-video',
    type: 'video',
    ratio: '16:9',
    duration: '78s',
    description: 'Backgammon platform tour: the live game, the back office and how I work with Claude Code',
    file: '/media/backgammon-1080.mp4',
    small: '/media/backgammon-720.mp4',
    poster: '/media/backgammon.jpg',
  },
  {
    id: 'invoicing-video',
    type: 'video',
    ratio: '16:9',
    duration: '94s',
    description: 'Invoicing system tour: quotes, purchase orders, delivery notes, invoices and PDFs, and how I built it with Claude Code',
    file: '/media/invoicing-1080.mp4',
    small: '/media/invoicing-720.mp4',
    poster: '/media/invoicing.jpg',
  },
  {
    id: 'builder-video',
    type: 'video',
    ratio: '16:9',
    duration: '124s',
    description: 'Website builder tour: the visual editor, styles per screen size, teams, the HTML and CSS export, and what I learned in Nuxt 3',
    file: '/media/snesia-1080.mp4',
    small: '/media/snesia-720.mp4',
    poster: '/media/snesia.jpg',
  },
  {
    id: 'more-plate',
    type: 'image',
    ratio: '16:9',
    description: 'Other client projects: an admin platform delivered in one month',
    file: '',
    plate: '1 month',
  },
  {
    id: 'intro-video',
    type: 'video',
    ratio: '16:9',
    duration: '77s',
    description: 'Intro video: my own voice, in English, over a marker sketch',
    file: '/media/hear-me-1080.mp4',
    small: '/media/hear-me-720.mp4',
    poster: '/media/hear-me.jpg',
  },
]

/** Words used on placeholders and players. */
export const mediaLabels = {
  photo: 'Photo',
  video: 'Video',
  image: 'Image',
  pdf: 'PDF',
  play: 'Play video',
  /** On the button that closes the large player. */
  close: 'Close',
}

// ---------------------------------------------------------------------------
// Links
// ---------------------------------------------------------------------------

// The address is drawn across the full width in chapter 09. Its type size in
// styles.css (.contact__email) is fitted to this exact address: if the
// address changes, that size has to be fitted again.
const emailAddress = 'saad@moatassime.com'

export const links = {
  email: `mailto:${emailAddress}`,
  /** The same address, with the subject of the email already filled in. */
  project: `mailto:${emailAddress}?subject=Project`,
  cv: '/cv.pdf',
  linkedin: 'https://linkedin.com/in/saad-moatassime-688853188',
  github: 'https://github.com/moatassime-saad',
}

// ---------------------------------------------------------------------------
// Search engines and link previews.
// None of this is drawn on the page: it fills the page's head when the site
// is built (title, description, the preview picture, and the facts about me
// that search engines read).
// ---------------------------------------------------------------------------

export const seo = {
  /** The address of the live site, without a slash at the end. */
  siteUrl: 'https://saad.moatassime.com',
  siteName: 'Moatassime Saad',

  /** The browser tab and the blue line in search results. 60 characters at most. */
  title: 'Moatassime Saad, Tech Lead & Software Architect',
  /** The grey text under it in search results. 155 characters at most. */
  description:
    'Moatassime Saad, Tech Lead & Software Architect in Morocco. I build the systems a business runs on, from the first call to delivery. Open for projects.',

  /** The picture shown when the link is shared. 1200 by 630, in /public. */
  image: {
    src: '/og.png',
    width: 1200,
    height: 630,
    alt: 'Moatassime Saad, Tech Lead & Software Architect',
  },

  /** Read by search engines only. */
  person: {
    givenName: 'Saad',
    familyName: 'Moatassime',
    /** The other order people type my name in. */
    alternateName: 'Saad Moatassime',
    employer: 'SafeApps',
    /** Two-letter codes: the country, and the languages I work in. */
    country: 'MA',
    languages: ['ar', 'en'],
  },
}

// ---------------------------------------------------------------------------
// 01 Hero
// ---------------------------------------------------------------------------

export const hero = {
  /*
   * Which hero the page draws. Both use every word and the photo below.
   *   'cover': the ink cover, the full name across the photo (HeroCover.tsx)
   *   'classic': the red panel with SAAD split in two colors (Hero.tsx)
   */
  design: 'cover' as 'cover' | 'classic',

  chapter: '01',
  firstName: 'Moatassime',
  lastName: 'Saad',
  fullName: 'Moatassime Saad',
  title: 'Tech Lead & Software Architect',
  line: 'I build the systems a business runs on, from the first call to delivery.',
  location: 'Morocco · UTC · Remote',

  /** Switch the "Open for projects" label on or off. */
  openToWork: true,
  openLabel: 'Open for projects',

  /*
   * The cutout. To replace it, overwrite the file and keep the name.
   * If the new photo has a different size, update width, height and
   * maxDisplayWidth (about half the pixel width keeps it sharp on phones).
   * hairTop: where the top of the hair sits, as a share of the height.
   * cropLine: where the shoulders reach the sides, as a share of the height.
   */
  photo: {
    src: '/media/Saad_Hero_Cutout.png',
    alt: 'Portrait of Moatassime Saad',
    width: 1024,
    height: 1536,
    maxDisplayWidth: 560,
    hairTop: 0.102,
    cropLine: 1,
  },

  /** The first button opens an email with the subject "Project". */
  actions: [
    { id: 'project', label: 'Start a project', href: links.project, primary: true },
    { id: 'cv', label: 'CV', href: links.cv },
    { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, external: true },
  ] as Action[],

  watch: { label: 'Watch 77 seconds', href: '#hear-me' },
}

// ---------------------------------------------------------------------------
// Harmony rule, for every chapter.
// Texts that sit in matching blocks are written to the same length, so they
// break into the same number of lines and the blocks stay the same size:
//   - the chapter intros (about 150 characters each)
//   - 02 and 06: the notes under the two grids of eight cells (30 characters
//     or so, never longer); every label is two words
//   - 03: the four card texts and the four card labels; card names are two words
//   - 04: the three "what" lines and the "owned" lines of the three tiles
//   - 05: the four timeline lines (one line each on a phone, 43 characters at most)
//   - 06: the three fact captions
//   - 08: the eight step labels and the eight step lines
// When you change one of them, keep it within two or three characters of its
// partners. The three tiles must also keep the same number of tags.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// 02 What I can build for you.
// Every kind of system named here is backed by a project lower on the page.
// ---------------------------------------------------------------------------

export const offer = {
  id: 'offer',
  chapter: '02',
  headline: 'What I can build for you.',

  /**
   * The kinds of systems: an icon, a two-word label, and one short note that
   * names the proof. The last cell is the call to action: it opens an email
   * with the subject "Project".
   */
  kinds: [
    { icon: 'operations', label: 'Operations systems', note: 'A clothing brand and eGrow.com' },
    { icon: 'integrations', label: 'Third-party integrations', note: 'Chat, stores, payments, carriers' },
    { icon: 'automation', label: 'AI automation', note: 'An automation engine, AI agents' },
    { icon: 'api', label: 'Public APIs', note: 'OAuth server and developer portal' },
    { icon: 'tools', label: 'Internal tools', note: 'Invoicing, admin and moderation' },
    { icon: 'realtime', label: 'Real-time platforms', note: 'Online multiplayer backgammon' },
    { icon: 'saas', label: 'SaaS products', note: 'Snesia, my own website builder' },
    { icon: 'project', label: 'Your project', note: 'Tell me what your business needs', href: links.project },
  ] as Way[],

  /** The integrations already built, as one row of small tags under the grid. */
  integrations: {
    label: 'Integrations built',
    tags: [
      'WhatsApp',
      'Messenger',
      'Instagram',
      'Shopify',
      'WooCommerce',
      'Stripe',
      'PayPal',
      'Shipping carriers',
    ],
  },
}

// ---------------------------------------------------------------------------
// 03 Built for clients.
// ---------------------------------------------------------------------------

export const clients = {
  id: 'clients',
  chapter: '03',
  headline: 'Built for clients.',
  intro:
    'I take client projects and work directly with the business owner each time, from the first call to delivery. These are the main ones, and one of my own.',

  /** The big card. "pipeline" is drawn as the diagram, in this order. "media" is its video. */
  feature: {
    label: 'Clothing brand operations system',
    name: 'From fabric to profit.',
    media: 'clothing-video',
    what: 'One system that runs a whole cash on delivery business: production, warehouse, orders, confirmation, carriers and profit.',
    pipeline: [
      'Fabric',
      'Cutting',
      'Workshops',
      'Scan',
      'Shelf',
      'Order',
      'Confirmation',
      'Pickup',
      'Carrier',
      'Delivered',
      'Profit',
    ],
    tags: [
      'Shopify orders',
      'WhatsApp, Messenger, Instagram',
      'Order automations',
      'VoIP calls',
      'Carrier tracking',
      'Team accounts',
    ],
  },

  /**
   * The four smaller cards. Each name is two words, one per line. Words
   * between == and == get a hand-drawn marker behind them, here and in every
   * chapter intro.
   */
  cards: [
    {
      label: 'Private client abroad',
      name: 'Backgammon platform',
      media: 'backgammon-video',
      text: 'Real-time multiplayer backgammon, a back office and an integrity monitor, ==built with Claude Code==.',
    },
    {
      label: 'Company in Morocco',
      name: 'Invoicing system',
      media: 'invoicing-video',
      text: 'Quotes, purchase orders, delivery notes and invoices in one system, ==built with Claude Code==.',
    },
    {
      label: 'Snesia, my own product',
      name: 'Website builder',
      media: 'builder-video',
      text: 'A website builder SaaS in the style of Webflow, designed and built alone, from 2024 to 2025.',
    },
    {
      label: 'Other client projects',
      name: 'And more.',
      media: 'more-plate',
      text: 'Among them, an admin platform for a client’s education marketplace, delivered in one month.',
    },
  ],
}

// ---------------------------------------------------------------------------
// 04 I build it.
// ---------------------------------------------------------------------------

export const build = {
  id: 'build',
  chapter: '04',
  headline: 'I build it.',
  intro:
    'Three production systems at SafeApps. I own backend and frontend on each, make the architecture decisions, lead the developers and review their pull requests.',

  /** The three tiles, picture on alternate sides. "tags" are the small grey context tags. */
  large: [
    {
      name: 'eGrow.com',
      what: 'An operations platform for online sellers: orders, CRM and messaging.',
      media: 'egrow-video',
      owned: [
        'I built the WhatsApp, Messenger and Instagram channels and comments.',
        'I migrated a legacy monolith to Laravel 12 and Nuxt 4 with zero downtime.',
        'I built the public GraphQL API, the OAuth server and the developer portal.',
      ],
      tags: ['2023 to now', '2M+ workflows a month'],
    },
    {
      name: 'eGrow Automations',
      what: 'A Zapier style automation engine with AI agents and a scenario builder.',
      media: 'automations-video',
      owned: [
        'I designed the engine: its execution model, queues and scenario builder.',
        'I designed and built a standalone AI agent with tool calling for customers.',
        'I built the in-app AI assistant that creates and edits customer automations.',
      ],
      tags: ['2025 to now', 'Embedded inside eGrow'],
    },
    {
      name: 'Internal CMS',
      what: 'The back office 25 to 30 moderators used daily, behind 10+ mobile apps.',
      media: 'cms-image',
      owned: [
        'I built the CMS behind the apps: tickets, reports and user content.',
        'It runs the news: headlines, text edits, fake news checks and removal.',
        'It manages the in-app ads and searches users, posts, comments and news.',
      ],
      tags: ['2021 to 2023', '50M+ installs'],
    },
  ],
}

// ---------------------------------------------------------------------------
// 05 I started as a junior. Four years later I was leading.
// ---------------------------------------------------------------------------

export const timeline = {
  id: 'path',
  chapter: '05',
  headline: 'I started as a junior. Four years later I was leading.',

  /** The month I joined SafeApps. The page counts the full years since then. */
  start: { year: 2021, month: 10 } as YearMonth,

  /**
   * The four stops of the timeline: a big mark and one line. Only 2021 is a
   * calendar year. {years} is the count of full years since "start". It goes
   * up by itself every October.
   */
  steps: [
    { mark: '2021', line: 'I joined SafeApps as a junior developer.' },
    { mark: '+3 years', line: 'By then I was designing the architecture.' },
    { mark: '+4 years', line: 'About four years in, I became tech lead.' },
    { mark: '{years}+ years', line: 'I lead the developers and the architecture.' },
  ],
}

// ---------------------------------------------------------------------------
// 06 And I'm the one they call when it breaks.
// ---------------------------------------------------------------------------

export const support = {
  id: 'support',
  chapter: '06',
  headline: 'And I’m the one they call when it breaks.',
  intro:
    'I am the escalation point for the support team. The simple cases stay with them. The technical ones come to me, and I own them until they are resolved.',

  /**
   * The row of facts. "value" is the big number, drawn in the accent color.
   * A fact with "since" counts the full years from that month by itself:
   * {years} is 3 today and becomes 4 in September 2027.
   * French stays written as "French (comprehension)", on one line.
   */
  facts: [
    {
      value: '{years}',
      unit: 'years',
      caption: 'Of customer work, alongside engineering.',
      since: { year: 2023, month: 9 },
    },
    { value: '1', unit: 'a week', caption: 'At least one partner or customer meeting.' },
    { value: '3', unit: 'languages', caption: 'Arabic, English, French\u00a0(comprehension).' },
  ] as { value: string; unit: string; caption: string; since?: YearMonth }[],

  /** The ways I work: an icon, a two-word label, one short note. */
  ways: [
    { icon: 'call', label: 'Live calls', note: 'Screen sharing on Google Meet' },
    { icon: 'remote', label: 'Remote sessions', note: 'AnyDesk on customer machines' },
    { icon: 'history', label: 'Run history', note: 'Logs, read next to the customer' },
    { icon: 'onboarding', label: 'Channel onboarding', note: 'WhatsApp, Messenger, Instagram' },
    { icon: 'demo', label: 'Product demos', note: 'Live demos and pre-sales calls' },
    { icon: 'training', label: 'Team training', note: 'Sessions for the support agents' },
    { icon: 'article', label: 'Help articles', note: 'Public articles and setup guides' },
    { icon: 'partner', label: 'Partner meetings', note: 'With the partner’s own engineers' },
  ] as Way[],
}

// ---------------------------------------------------------------------------
// 07 Hear me.
// ---------------------------------------------------------------------------

export const hearMe = {
  /** The hero's "Watch 77 seconds" button scrolls to this id. */
  id: 'hear-me',
  chapter: '07',
  headline: 'Hear me.',
  intro:
    'This is how I sound on a call: 77 seconds of my own voice, in English, over a marker sketch of my path, what I build and how I work with customers.',
  media: 'intro-video',
  tags: ['77 seconds', 'In English', 'My own voice'],
  /** The license of the music (CC BY 4.0) asks for this line. Every video on the
      page uses the same track, so this one line covers them all. */
  credit: {
    text: 'Music in every video on this page: “Galactic Rap” by Kevin MacLeod (incompetech.com), edited to fit, licensed under',
    license: { label: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' },
  },
}

// ---------------------------------------------------------------------------
// 08 I work with AI every day.
// ---------------------------------------------------------------------------

export const withAi = {
  id: 'ai',
  chapter: '08',
  headline: 'I work with AI every day.',
  intro:
    'I built the backgammon platform and the invoicing system ==with Claude Code==. Every piece of work goes through the same eight steps, in the same order.',

  /** The eight steps, in order. The decisions are mine, the AI writes what I ask for. */
  steps: [
    { label: 'AI proposes', line: 'I let the AI propose first, then I keep what is good and fix the rest.' },
    { label: 'Brainstorm', line: 'The AI and I talk it over until we agree on tools, code and approach.' },
    { label: 'Architecture', line: 'The architecture is mine: I decide how the whole system fits together.' },
    { label: 'Step by step', line: 'Then I go through the work step by step, one small piece at a time.' },
    { label: 'AI writes', line: 'The AI writes only the code I ask for, and I correct it when it is wrong.' },
    { label: 'AI test run', line: 'The AI runs the tests in a test environment, away from production.' },
    { label: 'File review', line: 'I read the changed files myself and make my own changes to the code.' },
    { label: 'My own test', line: 'Then I test it locally myself, and only after that I push it to staging.' },
  ],

}

// ---------------------------------------------------------------------------
// 09 Contact. No phone number on the page.
// ---------------------------------------------------------------------------

export const contact = {
  id: 'contact',
  chapter: '09',
  headline: 'Write to me.',
  /** Shown only while hero.openToWork is true, together with the label. */
  intro:
    'I am open for projects. Tell me what your business needs and what it runs on today, in a few lines. I am also open to a fully remote role in English.',
  email: emailAddress,
  actions: [
    { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, external: true },
    { id: 'github', label: 'GitHub', href: links.github, external: true },
    { id: 'cv', label: 'CV', href: links.cv },
  ] as Action[],
}
