import { build } from '../content'
import { pad } from '../lib/text'
import { Chapter, Tags } from './Chapter'
import { Media } from './Media'

/* 04 I build it: three tiles, the picture on alternate sides (each tile mirrors the one before). */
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
    </Chapter>
  )
}
