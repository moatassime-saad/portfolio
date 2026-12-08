import type { YearMonth } from '../content'

/*
 * Full years from a start month to a date. Used twice with the same code:
 * when the page is built, and again in the browser (src/main.ts), so a count
 * of years is right on the day someone reads the page.
 */
export function yearsSince(start: YearMonth, now: Date): number {
  const months = now.getFullYear() * 12 + now.getMonth() - (start.year * 12 + start.month - 1)
  return Math.max(0, Math.floor(months / 12))
}

/* The count on the day of the build. */
export const yearsAtBuild = (start: YearMonth) => yearsSince(start, new Date(__BUILT_AT__))
