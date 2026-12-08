import { hero } from '../content'
import type { Action } from '../content'
import { webpOf } from '../lib/images'

/* The small WebP copy for browsers that read it, the original for the rest. */
export function HeroPhoto() {
  const { photo } = hero
  const webp = webpOf(photo.src)
  return (
    <picture>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        decoding="async"
        fetchPriority="high"
      />
    </picture>
  )
}

export function OpenFlag() {
  if (!hero.openToWork) return null
  return <span className="flag t-label">{hero.openLabel}</span>
}

export function ActionLink({ action, className }: { action: Action; className: string }) {
  const external = action.external ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a className={className} href={action.href} {...external}>
      {action.label}
    </a>
  )
}

export function PlayIcon() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M2 1v10l9-5z" fill="currentColor" />
    </svg>
  )
}
