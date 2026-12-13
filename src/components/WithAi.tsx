import { withAi } from '../content'
import { pad } from '../lib/text'
import { Chapter } from './Chapter'

/* 08 I work with AI every day: the eight steps, in order. */
export function WithAi() {
  return (
    <Chapter id={withAi.id} number={withAi.chapter} headline={withAi.headline} intro={withAi.intro}>
      <ol className="track track--flow">
        {withAi.steps.map((step, n) => (
          <li className="track__stop" key={step.label}>
            <div className="flow__head">
              <span className="flow__num t-label">{pad(n + 1)}</span>
              <h3 className="flow__label">{step.label}</h3>
            </div>
            <p className="flow__line">{step.line}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  )
}
