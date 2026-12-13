import type { CSSProperties } from 'react'
import { media, mediaLabels } from '../content'
import type { MediaItem } from '../content'
import { versioned, webpOf } from '../lib/images'
import { PlayIcon } from './HeroParts'

/*
 * One spot for a picture or a video, looked up by id in the media list.
 * No file yet: a placeholder box in the final size that says what goes there.
 * No picture will ever come: one word drawn large in the same box ("plate"),
 * or a numbered grid of short words ("modules").
 * Video: only its still loads until the visitor clicks play, and it never
 * autoplays. The play button only carries the file's address, and the address
 * of its lighter copy when there is one: src/main.ts swaps the button for the
 * player on click.
 * A video in a small box (a card) is given "theater", the title of its
 * project: its still and play button stay in the box, and the video opens in
 * the large player over the page (Theater, below) under that title.
 */
export function Media({ id, theater }: { id: string; theater?: string }) {
  const item = media.find((entry) => entry.id === id)
  if (!item) return null

  const style = { '--ratio': item.ratio.replace(':', ' / ') } as CSSProperties

  if (!item.file && item.modules) {
    return (
      <div className="media media--modules" style={style} role="img" aria-label={item.description}>
        {item.modules.map((name, n) => (
          <span className="media__module" key={name} aria-hidden="true">
            <span className="media__module-num t-label">{String(n + 1).padStart(2, '0')}</span>
            {name}
          </span>
        ))}
      </div>
    )
  }

  if (!item.file && item.plate) {
    return (
      <div
        className="media media--plate"
        style={{ ...style, '--chars': item.plate.length } as CSSProperties}
        role="img"
        aria-label={item.description}
      >
        <span className="media__plate" aria-hidden="true">
          {item.plate}
        </span>
      </div>
    )
  }

  if (!item.file) {
    const spec = [`${mediaLabels[item.type]} ${item.ratio}`, item.duration].filter(Boolean).join(', ')
    return (
      <div className="media media--empty" style={style}>
        <div className="media__top">
          <p className="media__type t-label">{spec}</p>
          <Source item={item} />
        </div>
        <p className="media__desc">{item.description}</p>
      </div>
    )
  }

  return (
    <div className="media" style={style}>
      <Source item={item} />
      {item.type === 'video' ? (
        <Video item={item} theater={theater} />
      ) : (
        <Picture item={item} />
      )}
    </div>
  )
}

/* The label on the corner that says where the picture comes from. */
function Source({ item }: { item: MediaItem }) {
  return item.source ? <p className="media__source t-label">{item.source}</p> : null
}

/* The small WebP copy for browsers that read it, the original for the rest. */
function Picture({ item }: { item: MediaItem }) {
  const webp = webpOf(item.file)
  return (
    <picture>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img src={versioned(item.file)} alt={item.description} loading="lazy" decoding="async" />
    </picture>
  )
}

function Video({ item, theater }: { item: MediaItem; theater?: string }) {
  const webp = item.poster ? webpOf(item.poster) : undefined
  return (
    <>
      {item.poster && (
        <picture>
          {webp && <source srcSet={webp} type="image/webp" />}
          <img src={versioned(item.poster)} alt="" loading="lazy" decoding="async" />
        </picture>
      )}
      <button
        type="button"
        className="media__play"
        aria-label={`${mediaLabels.play}: ${item.description}`}
        aria-haspopup={theater ? 'dialog' : undefined}
        data-video={versioned(item.file)}
        data-video-small={item.small ? versioned(item.small) : undefined}
        data-video-theater={theater}
      >
        <PlayIcon />
      </button>
    </>
  )
}

/*
 * The large player. A video that sits in a small box opens here, over the
 * page, at the size of the intro video. It is drawn once and stays empty:
 * src/main.ts puts the video and its title in on click, and takes the video
 * out again when the visitor closes it.
 */
export function Theater() {
  return (
    <dialog className="theater" id="theater" aria-labelledby="theater-title">
      <div className="theater__inner">
        <div className="theater__bar">
          <p className="theater__title" id="theater-title" />
          <button type="button" className="theater__close btn" data-theater-close>
            {mediaLabels.close}
            <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <path d="M2 2l8 8M10 2l-8 8" fill="none" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </button>
        </div>
        <div className="theater__frame media" />
      </div>
    </dialog>
  )
}
