import { hero, seo } from '../content'
import { available } from '../lib/actions'
import { heroPhotoVars } from '../lib/heroStyle'
import { ActionLink, HeroPhoto, OpenFlag, PlayIcon } from './HeroParts'

/*
 * 01 Hero, the "cover" design (content.ts, hero.design). An ink cover: the
 * cutout stands on a red slab, and the full name is set as one justified
 * block of two widths (MOATASSIME condensed, SAAD expanded). The block is
 * drawn twice at the same place: solid behind the photo and as a hairline
 * outline in front of it, so the letters run on across the body.
 * Layout, sizes and motion are in styles.css, under "01 Hero, cover".
 */
function Name() {
  return (
    <>
      <span className="cover__line">
        <span className="cover__word cover__word--first">{hero.firstName}</span>
      </span>
      <span className="cover__line">
        <span className="cover__word cover__word--last">{hero.lastName}</span>
      </span>
    </>
  )
}

export function HeroCover() {
  return (
    <header className="cover" style={heroPhotoVars}>
      <div className="cover__bar">
        <div className="cover__bar-left">
          <span className="t-num">{hero.chapter}</span>
          <span className="t-label">{hero.fullName}</span>
        </div>
        <OpenFlag />
      </div>

      <div className="cover__stage">
        <div className="cover__slab" aria-hidden="true" />
        {/* The page's one main heading says the full name and title. The
            giant block is its drawing. */}
        <h1 className="cover__name">
          <span className="sr-only">{seo.title}</span>
          <span className="cover__lines" aria-hidden="true">
            <Name />
          </span>
        </h1>
        <div className="cover__photo">
          <HeroPhoto />
        </div>
        <div className="cover__name cover__name--outline" aria-hidden="true">
          <span className="cover__lines">
            <Name />
          </span>
        </div>
      </div>

      <div className="cover__deck">
        <div className="cover__main">
          <p className="cover__title">{hero.title}</p>
          <p className="cover__text">{hero.line}</p>
        </div>
        <div className="cover__side">
          <p className="cover__loc t-label">{hero.location}</p>
          <div className="cover__actions">
            <div className="cover__links">
              {available(hero.actions).map((action) => (
                <ActionLink
                  key={action.id}
                  action={action}
                  className={action.primary ? 'btn cover__start' : 'btn'}
                />
              ))}
            </div>
            <a className="btn cover__watch" href={hero.watch.href}>
              <PlayIcon />
              {hero.watch.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
