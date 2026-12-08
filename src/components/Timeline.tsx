import type { CSSProperties } from 'react'
import { timeline } from '../content'
import { withYears } from '../lib/text'
import { fullYearsSince, useCurrentMonth } from '../lib/time'
import { Chapter } from './Chapter'

/* 02 The path: three stops on one line. The last one counts the years. */
export function Timeline() {
  const years = fullYearsSince(timeline.start, useCurrentMonth())
  const steps = timeline.steps.map((step) => ({ ...step, mark: withYears(step.mark, years) }))

  /* The longest mark sets the size of all three, so a longer count still fits. */
  const sizing = {
    '--mark-chars': Math.max(...steps.map((step) => step.mark.length)),
  } as CSSProperties

  return (
    <Chapter id={timeline.id} number={timeline.chapter} headline={timeline.headline} dark>
      <ol className="track track--timeline" style={sizing}>
        {steps.map((step) => (
          <li className="track__stop" key={step.line}>
            <p className="timeline__mark">{step.mark}</p>
            <p className="timeline__line">{step.line}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  )
}
