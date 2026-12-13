import type { WayIcon as WayIconName } from '../content'

/* Line icons for the two grids of eight cells (chapters 02 and 06), drawn on
   a 24 grid with square corners. */
const paths: Record<WayIconName, string> = {
  // 02 What I can build for you
  // Connected boxes
  operations: 'M8 2h8v6H8z M12 8v4 M5 16v-4h14v4 M2 16h6v6H2z M16 16h6v6h-6z',
  // Plug
  integrations: 'M9 2v5 M15 2v5 M6 7h12v6l-3 3H9l-3-3z M12 16v6',
  // Lightning bolt
  automation: 'M13 2 5 13h6l-1 9 9-12h-6z',
  // Code brackets
  api: 'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
  // Admin screen with a side menu
  tools: 'M2 4h20v16H2z M2 9h20 M8 9v11 M11 13h8 M11 16h5',
  // Live signal
  realtime: 'M2 12h4l3-7 5 14 3-7h5',
  // Stacked layers: a product built in layers
  saas: 'M12 3 2 8l10 5 10-5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  // Arrow out
  project: 'M6 18 18 6 M8 6h10v10',

  // 06 Support
  // Camera
  call: 'M2 6h13v12H2z M15 10.5 22 7v10l-7-3.5',
  // Screen with a cursor
  remote: 'M2 4h20v13H2z M12 17v4 M8 21h8 M9 7.5l6 3-2.5 1-1 2.5z',
  // Lines of a log
  history: 'M3 6h2 M8 6h13 M3 12h2 M8 12h13 M3 18h2 M8 18h9',
  // Arrow through a door
  onboarding: 'M13 3h8v18h-8 M3 12h11 M10 8l4 4-4 4',
  // Screen on a stand, with play
  demo: 'M2 4h20v12H2z M12 16v5 M8 21h8 M10 7.5v5l4.5-2.5z',
  // Graduation cap
  training: 'M12 4 2 9l10 5 10-5z M6 11v5l6 3 6-3v-5 M22 9v6',
  // Page with text
  article: 'M5 2h10l4 4v16H5z M15 2v4h4 M8 11h8 M8 15h8 M8 19h5',
  // Two speech boxes
  partner: 'M2 3h13v9H7l-3 3v-3H2z M17 8h5v9h-2v3l-3-3h-6v-2',
}

export function WayIcon({ name }: { name: WayIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  )
}
