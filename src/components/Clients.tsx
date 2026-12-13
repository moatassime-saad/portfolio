import { clients } from '../content'
import { pad } from '../lib/text'
import { Chapter, Marked, StackedWords, Tags } from './Chapter'
import { Media } from './Media'

/* 03 Built for clients: one big card with its video and the pipeline diagram,
   then four cards. The big card's video is large enough to play where it is.
   A small card shows its video's still: play opens the video in the large
   player. */
export function Clients() {
  const { feature, cards } = clients
  return (
    <Chapter id={clients.id} number={clients.chapter} headline={clients.headline} intro={clients.intro} dark>
      <article className="feature">
        <div className="feature__head">
          <div className="feature__title">
            <p className="feature__label t-label">{feature.label}</p>
            <h3 className="feature__name">{feature.name}</h3>
          </div>
          <p className="feature__what">{feature.what}</p>
        </div>
        <div className="feature__media">
          <Media id={feature.media} />
        </div>
        <ol className="track track--pipeline">
          {feature.pipeline.map((word, n) => (
            <li className="track__stop" key={word}>
              <span className="pipeline__num t-label">{pad(n + 1)}</span>
              <span className="pipeline__word">{word}</span>
            </li>
          ))}
        </ol>
        <Tags tags={feature.tags} />
      </article>

      <ul className="cards">
        {cards.map((card) => (
          <li className="card" key={card.name}>
            <Media id={card.media} theater={card.name} />
            <p className="card__label t-label">{card.label}</p>
            <h3 className="card__name">
              <StackedWords text={card.name} />
            </h3>
            <p className="card__text">
              <Marked text={card.text} />
            </p>
          </li>
        ))}
      </ul>
    </Chapter>
  )
}
