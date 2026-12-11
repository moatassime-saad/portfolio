import type { CSSProperties } from 'react'
import { media, mediaLabels } from '../content'
import type { MediaItem } from '../content'
import { versioned, webpOf } from '../lib/images'
import { PlayIcon } from './HeroParts'

/*
 * One spot for a picture or a video, looked up by id in the media list.
 * No file yet: a placeholder box in the final size that says what goes there.
 * Video: only its still loads until the visitor clicks play, and it never
 * autoplays. The play button only carries the file's address, and the address
 * of its lighter copy when there is one: src/main.ts swaps the button for the
 * player on click.
 */
export function Media({ id }: { id: string }) {
  const item = media.find((entry) => entry.id === id)
  if (!item) return null

  const style = { '--ratio': item.ratio.replace(':', ' / ') } as CSSProperties

  if (!item.file) {
    const spec = [`${mediaLabels[item.type]} ${item.ratio}`, item.duration].filter(Boolean).join(', ')
    return (
      <div className="media media--empty" style={style}>
        <p className="media__type t-label">{spec}</p>
        <p className="media__desc">{item.description}</p>
      </div>
    )
  }

  return (
    <div className="media" style={style}>
      {item.type === 'video' ? (
        <Video item={item} />
      ) : (
        <Picture item={item} />
      )}
    </div>
  )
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

function Video({ item }: { item: MediaItem }) {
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
        data-video={versioned(item.file)}
        data-video-small={item.small ? versioned(item.small) : undefined}
      >
        <PlayIcon />
      </button>
    </>
  )
}
