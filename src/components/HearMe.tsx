import { hearMe } from '../content'
import { Chapter, Tags } from './Chapter'
import { Media } from './Media'

/* 05 Hear me: the intro video, as one large player. */
export function HearMe() {
  return (
    <Chapter id={hearMe.id} number={hearMe.chapter} headline={hearMe.headline} intro={hearMe.intro}>
      <div className="player">
        <Media id={hearMe.media} />
        <Tags tags={hearMe.tags} />
      </div>
    </Chapter>
  )
}
