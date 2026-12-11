import { hero, seo } from '../content'
import { available } from '../lib/actions'
import { heroPhotoVars } from '../lib/heroStyle'
import { ActionLink, HeroPhoto, OpenFlag, PlayIcon } from './HeroParts'

/*
 * 01 Hero: red panel, name split in two colors. The word is drawn twice on wide
 * screens: black on the page, and white inside the panel, which clips it.
 * Layout and sizes are in styles.css.
 */
export function Hero() {
  return (
    <header className="hero" style={heroPhotoVars}>
      <div className="hero__bar">
        <div className="hero__bar-left">
          <span className="t-num">{hero.chapter}</span>
          <span className="t-label">{hero.fullName}</span>
        </div>
        <OpenFlag />
      </div>

      <div className="hero__stage">
        {/* The page's one main heading says the full name and title. The
            giant word is its drawing. */}
        <h1 className="hero__word hero__word--base">
          <span className="sr-only">{seo.title}</span>
          <span aria-hidden="true">{hero.lastName}</span>
        </h1>
        <div className="hero__panel">
          <span className="hero__word hero__word--inside" aria-hidden="true">
            {hero.lastName}
          </span>
          <HeroPhoto />
        </div>
      </div>

      <div className="hero__info">
        <div className="hero__info-inner">
          <div className="hero__main">
            <p className="hero__title">{hero.title}</p>
            <p className="hero__line">{hero.line}</p>
          </div>
          <div className="hero__side">
            <p className="hero__loc t-label">{hero.location}</p>
            <div className="hero__actions">
              <div className="hero__links">
                {available(hero.actions).map((action) => (
                  <ActionLink
                    key={action.id}
                    action={action}
                    className={action.primary ? 'btn hero__start' : 'btn'}
                  />
                ))}
              </div>
              <a className="btn hero__watch" href={hero.watch.href}>
                <PlayIcon />
                {hero.watch.label}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__ground" aria-hidden="true" />
    </header>
  )
}
