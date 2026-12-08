import { build } from '../content'
import { pad } from '../lib/text'
import { Chapter, Tags } from './Chapter'
import { Media } from './Media'

/* 03 I build it: two large video tiles (the second mirrors the first), then two small tiles. */
export function Build() {
  return (
    <Chapter id={build.id} number={build.chapter} headline={build.headline} intro={build.intro}>
      <div className="work">
        {build.large.map((tile, i) => (
          <article className={i % 2 ? 'work-tile work-tile--flip' : 'work-tile'} key={tile.name}>
            <div className="work-tile__media">
              <Media id={tile.media} />
            </div>
            <div className="work-tile__text">
              <h3 className="work-tile__name">{tile.name}</h3>
              <p className="work-tile__what">{tile.what}</p>
              <ol className="owned">
                {tile.owned.map((line, n) => (
                  <li key={line}>
                    <span className="owned__idx t-label">{pad(n + 1)}</span>
                    {line}
                  </li>
                ))}
              </ol>
              <Tags tags={tile.tags} />
            </div>
          </article>
        ))}
      </div>

      <div className="work-small">
        {build.small.map((tile) => (
          <article className="small-tile" key={tile.name}>
            <Media id={tile.media} />
            <div className="small-tile__text">
              <p className="small-tile__what t-label">{tile.what}</p>
              <h3 className="small-tile__name">{tile.name}</h3>
              <p className="small-tile__owned">{tile.owned}</p>
              <Tags tags={tile.tags} />
            </div>
          </article>
        ))}
      </div>
    </Chapter>
  )
}
