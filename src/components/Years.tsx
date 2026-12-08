import type { YearMonth } from '../content'
import { yearsAtBuild } from '../lib/time'

/*
 * A text from content.ts with {years} in it. The number is the count of full
 * years since a month: right on the day of the build, and brought up to date
 * in the browser by src/main.ts, which finds it by its data attribute.
 */
export function WithYears({ text, since }: { text: string; since: YearMonth }) {
  const [before, after] = text.split('{years}')
  if (after === undefined) return <>{text}</>
  return (
    <>
      {before}
      <span data-years-since={`${since.year}-${since.month}`}>{yearsAtBuild(since)}</span>
      {after}
    </>
  )
}
