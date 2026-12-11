import { support } from '../content'
import { Chapter } from './Chapter'
import { Ways } from './Ways'
import { WithYears } from './Years'

/* 06 Support: a row of three facts, then the eight ways of working. */
export function Support() {
  return (
    <Chapter id={support.id} number={support.chapter} headline={support.headline} intro={support.intro}>
      <dl className="facts">
        {support.facts.map((fact) => (
          <div className="fact" key={fact.unit}>
            <dt>
              <span className="fact__value">
                {fact.since ? <WithYears text={fact.value} since={fact.since} /> : fact.value}
              </span>
              <span className="fact__unit">{fact.unit}</span>
            </dt>
            <dd className="fact__caption">{fact.caption}</dd>
          </div>
        ))}
      </dl>

      <Ways items={support.ways} />
    </Chapter>
  )
}
