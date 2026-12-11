import { offer } from '../content'
import { Chapter, Tags } from './Chapter'
import { Ways } from './Ways'

/* 02 What I can build for you: seven kinds of systems and the call to action
   in one grid of eight cells, then the integrations already built, as tags. */
export function Offer() {
  return (
    <Chapter id={offer.id} number={offer.chapter} headline={offer.headline}>
      <Ways items={offer.kinds} />
      <div className="proof">
        <p className="t-label">{offer.integrations.label}</p>
        <Tags tags={offer.integrations.tags} />
      </div>
    </Chapter>
  )
}
