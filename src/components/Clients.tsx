import { clients } from '../content'
import { pad } from '../lib/text'
import { Chapter, StackedWords, Tags } from './Chapter'

/* 03 Built for clients: one big card with the pipeline diagram, then four cards. */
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
            <p className="card__label t-label">{card.label}</p>
            <h3 className="card__name">
              <StackedWords text={card.name} />
            </h3>
            <p className="card__text">{card.text}</p>
          </li>
        ))}
      </ul>
    </Chapter>
  )
}
