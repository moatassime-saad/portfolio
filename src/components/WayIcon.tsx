import type { WayIcon as WayIconName } from '../content'

/* Line icons for chapter 04, drawn on a 24 grid with square corners. */
const paths: Record<WayIconName, string> = {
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
