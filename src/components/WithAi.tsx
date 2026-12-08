import { withAi } from '../content'
import { pad } from '../lib/text'
import { Chapter } from './Chapter'
import { Media } from './Media'

/* 07 I work with AI every day: the four steps, then the videos. */
export function WithAi() {
  const { gallery } = withAi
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

      <div className="gallery">
        <div className="gallery__head">
          <h3 className="gallery__title">{gallery.title}</h3>
          <p className="gallery__text">{gallery.text}</p>
        </div>
        <ul className="gallery__grid">
          {gallery.media.map((id) => (
            <li key={id}>
              <Media id={id} />
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  )
}
