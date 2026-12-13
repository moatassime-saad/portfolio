import { hearMe } from '../content'
import { Chapter, Tags } from './Chapter'
import { Media } from './Media'

/* 07 Hear me: the intro video, as one large player. Under it, the credit for the
   music, which covers every video on the page. */
export function HearMe() {
  const { credit } = hearMe
  return (
    <Chapter id={hearMe.id} number={hearMe.chapter} headline={hearMe.headline} intro={hearMe.intro} dark>
      <div className="player">
        <Media id={hearMe.media} />
        <div className="player__foot">
          <Tags tags={hearMe.tags} />
          <p className="player__credit">
            {credit.text}{' '}
            <a href={credit.license.href} target="_blank" rel="noreferrer">
              {credit.license.label}
            </a>
          </p>
        </div>
      </div>
    </Chapter>
  )
}
