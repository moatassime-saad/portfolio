import { useState } from 'react'
import type { CSSProperties } from 'react'
import { media, mediaLabels } from '../content'
import type { MediaItem } from '../content'
import { webpOf } from '../lib/images'
import { PlayIcon } from './HeroParts'

/*
 * One spot for a picture or a video, looked up by id in the media list.
 * No file yet: a placeholder box in the final size that says what goes there.
 * Video: nothing loads until the visitor clicks play, and it never autoplays.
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
      <img src={item.file} alt={item.description} loading="lazy" decoding="async" />
    </picture>
  )
}

function Video({ item }: { item: MediaItem }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return <video src={item.file} poster={item.poster || undefined} controls autoPlay playsInline />
  }

  return (
    <>
      {item.poster && <img src={item.poster} alt="" loading="lazy" decoding="async" />}
      <button
        type="button"
        className="media__play"
        aria-label={`${mediaLabels.play}: ${item.description}`}
        onClick={() => setPlaying(true)}
      >
        <PlayIcon />
      </button>
    </>
  )
}
