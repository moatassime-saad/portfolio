import { useSyncExternalStore } from 'react'
import type { YearMonth } from '../content'

/* Months counted from year zero, so that two of them can be subtracted. */
const monthNumber = (date: Date) => date.getFullYear() * 12 + date.getMonth()

const subscribe = () => () => {}

/*
 * The current month. In the browser it is today's month. In pre-rendered HTML
 * it is the month of the build, and the browser corrects it when the page
 * loads, so a count of years is never stale and never breaks hydration.
 */
export function useCurrentMonth(): number {
  return useSyncExternalStore(
    subscribe,
    () => monthNumber(new Date()),
    () => monthNumber(new Date(__BUILT_AT__)),
  )
}

/* Full years from a start month to the given month. */
export function fullYearsSince(start: YearMonth, month: number): number {
  const startMonth = start.year * 12 + start.month - 1
  return Math.max(0, Math.floor((month - startMonth) / 12))
}
