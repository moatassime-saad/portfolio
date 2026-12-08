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
  /** Videos only: the still shown before play. Path under /public. */
  poster?: string
}

export type Action = {
  id: 'email' | 'cv' | 'linkedin' | 'github'
  label: string
  href: string
  /** Opens in a new tab. */
  external?: boolean
}

/** A month on the calendar. Year counts on the page are worked out from one. */
export type YearMonth = { year: number; month: number }

export type WayIcon =
  | 'call'
  | 'remote'
  | 'history'
  | 'onboarding'
  | 'demo'
  | 'training'
  | 'article'
  | 'partner'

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
    duration: '30s',
    description: 'eGrow.com tour: orders, the CRM and the inbox with its three channels',
    file: '',
    poster: '',
  },
  {
    id: 'automations-video',
    type: 'video',
    ratio: '16:9',
    duration: '30s',
    description: 'Automation builder tour: a WhatsApp order confirmation flow, built live',
    file: '',
    poster: '',
  },
  {
    id: 'beloud-image',
    type: 'image',
    ratio: '4:3',
    description: 'Beloud.com on the web, beside the iOS app',
    file: '',
  },
  {
    id: 'cms-image',
    type: 'image',
    ratio: '4:3',
    description: 'The moderation and ticket handling screen',
    file: '',
  },
  {
    id: 'intro-video',
    type: 'video',
    ratio: '16:9',
    duration: '60s',
    description: 'Intro video: me on camera, speaking English',
    file: '',
    poster: '',
  },
  {
    id: 'ai-video-1',
    type: 'video',
    ratio: '9:16',
    description: 'Ad video one, with voiceover and captions',
    file: '',
    poster: '',
  },
  {
    id: 'ai-video-2',
    type: 'video',
    ratio: '9:16',
    description: 'Ad video two, in a different animation style',
    file: '',
    poster: '',
  },
  {
    id: 'ai-video-3',
    type: 'video',
    ratio: '9:16',
    description: 'Explainer one, with voiceover and music',
    file: '',
    poster: '',
  },
  {
    id: 'ai-video-4',
    type: 'video',
    ratio: '9:16',
    description: 'Explainer two, on eGrow’s own dashboard',
    file: '',
    poster: '',
  },
]

/** Words used on placeholders and players. */
export const mediaLabels = {
  photo: 'Photo',
  video: 'Video',
  image: 'Image',
  pdf: 'PDF',
  play: 'Play video',
}

// ---------------------------------------------------------------------------
// Links
// ---------------------------------------------------------------------------

// The address is drawn across the full width in chapter 08. Its type size in
// styles.css (.contact__email) is fitted to this exact address: if the
// address changes, that size has to be fitted again.
const emailAddress = 'saad@moatassime.com'

export const links = {
  email: `mailto:${emailAddress}`,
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
    "Moatassime Saad, Tech Lead & Software Architect in Morocco. I build SaaS products, and I'm the one customers call when something technical breaks.",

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
  chapter: '01',
  firstName: 'Moatassime',
  lastName: 'Saad',
  fullName: 'Moatassime Saad',
  title: 'Tech Lead & Software Architect',
  line: "I build SaaS products, and I'm the one customers call when something technical breaks.",
  location: 'Morocco · UTC · Remote',

  /** Switch the "Open to remote roles" label on or off. */
  openToWork: true,
  openLabel: 'Open to remote roles',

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
    width: 1122,
    height: 1402,
    maxDisplayWidth: 560,
    hairTop: 0.121,
    cropLine: 0.72,
  },

  actions: [
    { id: 'email', label: 'Email', href: links.email },
    { id: 'cv', label: 'CV', href: links.cv },
    { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, external: true },
  ] as Action[],

  watch: { label: 'Watch 60 seconds', href: '#hear-me' },
}

// ---------------------------------------------------------------------------
// Harmony rule, for every chapter.
// Texts that sit in matching blocks are written to the same length, so they
// break into the same number of lines and the blocks stay the same size:
//   - the chapter intros (about 150 characters each)
//   - 02: the three timeline lines (one line each, 42 characters at most)
//   - 03: the two "what" lines and the six "owned" lines of the large tiles
//   - 03: the two "owned" sentences, the two labels and the two tags of the small tiles
//   - 04: the three fact captions
//   - 04: the eight notes under the ways (30 characters or so, never longer)
//   - 06: the four card texts and the four card labels; card names are two words
//   - 07: the four step lines, and the four video descriptions
// When you change one of them, keep it within two or three characters of its
// partners. The two large tiles must also keep the same number of tags.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// 02 I started as a junior. Three years later I was leading.
// ---------------------------------------------------------------------------

export const timeline = {
  id: 'path',
  chapter: '02',
  headline: 'I started as a junior. Three years later I was leading.',

  /** The month I joined SafeApps. The page counts the full years since then. */
  start: { year: 2021, month: 10 } as YearMonth,

  /**
   * The three stops of the timeline: a big mark and one line. {years} is
   * the count of full years since "start". It goes up by itself every October.
   */
  steps: [
    { mark: '2021', line: 'I joined SafeApps as a junior developer.' },
    { mark: '+3 years', line: 'About three years in, I became tech lead.' },
    { mark: '{years}+ years', line: 'I lead two engineers and the architecture.' },
  ],
}

// ---------------------------------------------------------------------------
// 03 I build it.
// ---------------------------------------------------------------------------

export const build = {
  id: 'build',
  chapter: '03',
  headline: 'I build it.',
  intro:
    'Four production systems at SafeApps. I own backend and frontend on each, make the architecture decisions and own code review for two other engineers.',

  /** The two large video tiles. "tags" are the small grey context tags. */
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
  ],

  /** The two small tiles. */
  small: [
    {
      name: 'Beloud.com',
      what: 'Social network',
      media: 'beloud-image',
      owned:
        'I rebuilt the web platform for the rebrand and shipped the native iOS app from scratch in Flutter.',
      tags: ['A network of 50M+ users'],
    },
    {
      name: 'Internal CMS',
      what: 'Moderation tool',
      media: 'cms-image',
      owned:
        'I built the moderation and ticketing tool that replaced manual bans and manual ticket handling.',
      tags: ['25 to 30 moderators daily'],
    },
  ],
}

// ---------------------------------------------------------------------------
// 04 And I'm the one they call when it breaks.
// ---------------------------------------------------------------------------

export const support = {
  id: 'support',
  chapter: '04',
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
  ] as { icon: WayIcon; label: string; note: string }[],
}

// ---------------------------------------------------------------------------
// 05 Hear me.
// ---------------------------------------------------------------------------

export const hearMe = {
  /** The hero's "Watch 60 seconds" button scrolls to this id. */
  id: 'hear-me',
  chapter: '05',
  headline: 'Hear me.',
  intro:
    'This is how I sound on a call: sixty seconds on camera, in English, about what I build and the customers, support agents and partners I work with.',
  media: 'intro-video',
  tags: ['60 seconds', 'In English', 'On camera'],
}

// ---------------------------------------------------------------------------
// 06 Beyond the job.
// ---------------------------------------------------------------------------

export const beyond = {
  id: 'beyond',
  chapter: '06',
  headline: 'Beyond the job.',
  intro:
    'Beside my job I take freelance projects, and I work directly with the business owner each time, from the first call to delivery. These are the main ones.',

  /** The big card. "pipeline" is drawn as the diagram, in this order. */
  feature: {
    label: 'Clothing brand operations system',
    name: 'From fabric to profit.',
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

  /** The four smaller cards. Each name is two words, one per line. */
  cards: [
    {
      label: 'Private client abroad',
      name: 'Backgammon platform',
      text: 'Online multiplayer backgammon: real-time play, an operator back office and an integrity monitor.',
    },
    {
      label: 'Company in Morocco',
      name: 'Invoicing system',
      text: 'Quotes, purchase orders, delivery notes and invoices, with clients and suppliers, in one system.',
    },
    {
      label: 'Snesia, my own product',
      name: 'Website builder',
      text: 'A website builder SaaS in the style of Webflow, designed and built alone, from 2024 to 2025.',
    },
    {
      label: 'Other freelance work',
      name: 'And more.',
      text: 'Among them, an admin platform for a client’s education marketplace, delivered in one month.',
    },
  ],
}

// ---------------------------------------------------------------------------
// 07 I work with AI every day.
// ---------------------------------------------------------------------------

export const withAi = {
  id: 'ai',
  chapter: '07',
  headline: 'I work with AI every day.',
  intro:
    'I use AI for coding, debugging, testing and thinking through architecture. Every piece of work goes through the same four steps, in the same order.',

  /** The four steps, in order. */
  steps: [
    { label: 'Brainstorm', line: 'The AI and I talk it over until we agree on tools, code and approach.' },
    { label: 'Step by step', line: 'Then I go through the work step by step, one small piece at a time.' },
    { label: 'AI test run', line: 'The AI runs the tests in a test environment, away from production.' },
    { label: 'My own test', line: 'Then I test it locally myself, and only after that I push it to staging.' },
  ],

  /** The videos made with my own tool. The tool itself is never linked. */
  gallery: {
    title: 'Ads and explainers',
    text: 'A private tool I built: more than 80 animation styles, with voiceover, sound effects, captions and music.',
    media: ['ai-video-1', 'ai-video-2', 'ai-video-3', 'ai-video-4'],
  },
}

// ---------------------------------------------------------------------------
// 08 Contact. No phone number on the page.
// ---------------------------------------------------------------------------

export const contact = {
  id: 'contact',
  chapter: '08',
  headline: 'Write to me.',
  /** Shown only while hero.openToWork is true, together with the label. */
  intro:
    'I am open to fully remote roles in English: technical support, integrations, solutions and customer success first, and senior engineering roles too.',
  email: emailAddress,
  actions: [
    { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, external: true },
    { id: 'github', label: 'GitHub', href: links.github, external: true },
    { id: 'cv', label: 'CV', href: links.cv },
  ] as Action[],
}
