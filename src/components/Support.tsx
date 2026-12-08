import { support } from '../content'
import { withYears } from '../lib/text'
import { fullYearsSince, useCurrentMonth } from '../lib/time'
import { Chapter, StackedWords } from './Chapter'
import { WayIcon } from './WayIcon'

/* 04 Support: a row of three facts, then the eight ways of working. */
export function Support() {
  const month = useCurrentMonth()

  return (
    <Chapter
      id={support.id}
      number={support.chapter}
      headline={support.headline}
      intro={support.intro}
      dark
    >
      <dl className="facts">
        {support.facts.map((fact) => (
          <div className="fact" key={fact.unit}>
            <dt>
              <span className="fact__value">
                {fact.since ? withYears(fact.value, fullYearsSince(fact.since, month)) : fact.value}
              </span>
              <span className="fact__unit">{fact.unit}</span>
            </dt>
            <dd className="fact__caption">{fact.caption}</dd>
          </div>
        ))}
      </dl>

      <ul className="ways">
        {support.ways.map((way) => (
          <li className="way" key={way.label}>
            <WayIcon name={way.icon} />
            <h3 className="way__label">
              <StackedWords text={way.label} />
            </h3>
            <p className="way__note">{way.note}</p>
          </li>
        ))}
      </ul>
    </Chapter>
  )
}
