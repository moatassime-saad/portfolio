import type { CSSProperties } from 'react'
import { timeline } from '../content'
import { withYears } from '../lib/text'
import { yearsAtBuild } from '../lib/time'
import { Chapter } from './Chapter'
import { WithYears } from './Years'

/* 02 The path: three stops on one line. The last one counts the years. */
export function Timeline() {
  const years = yearsAtBuild(timeline.start)

  /* The longest mark sets the size of all three, so a longer count still fits. */
  const sizing = {
    '--mark-chars': Math.max(...timeline.steps.map((step) => withYears(step.mark, years).length)),
  } as CSSProperties

  return (
    <Chapter id={timeline.id} number={timeline.chapter} headline={timeline.headline} dark>
      <ol className="track track--timeline" style={sizing}>
        {timeline.steps.map((step) => (
          <li className="track__stop" key={step.line}>
            <p className="timeline__mark">
              <WithYears text={step.mark} since={timeline.start} />
            </p>
            <p className="timeline__line">{step.line}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  )
}
