import { hero } from '../content'

/*
 * Pictures and videos are cached by browsers for a year, so their addresses
 * carry a stamp that changes with every build: a replaced file is fetched
 * again, an unchanged page costs nothing.
 */
const stamp = Date.parse(__BUILT_AT__).toString(36)

export const versioned = (file: string) => `${file}?v=${stamp}`

/*
 * scripts/images.mjs writes WebP copies of every PNG and JPG in /public/media
 * into /public/media/opt: one at the full size, and one for each of these
 * widths. Keep this list the same as in that script.
 */
const SMALLER_WIDTHS = [560, 880]

const copyOf = (file: string, suffix = '') => {
  const match = file.match(/^\/media\/([^/]+)\.(png|jpe?g)$/i)
  return match ? versioned(`/media/opt/${match[1]}${suffix}.webp`) : undefined
}

/* The full-size WebP copy of a picture, or nothing for a file that has none. */
export const webpOf = (file: string) => copyOf(file)

/* All the WebP copies of a picture whose width is known, for the browser to
   pick the smallest one that is still sharp on its screen. */
export function webpSet(file: string, width: number) {
  if (!copyOf(file)) return undefined
  return [
    ...SMALLER_WIDTHS.filter((w) => w < width).map((w) => `${copyOf(file, `-${w}`)} ${w}w`),
    `${copyOf(file)} ${width}w`,
  ].join(', ')
}

/*
 * How wide the hero photo is drawn (styles.css, --pw), for the design that
 * content.ts picks (hero.design). The preload tag below and the photo itself
 * share this, so the browser fetches the photo once, in the right size.
 *   classic: the full width of the screen on a phone, and never wider than
 *     maxDisplayWidth.
 *   cover: 120% of the screen's width on a phone (a close crop), never
 *     wider than 36rem; on wide screens as tall as the screen, never wider
 *     than 40rem (styles.css, "01 Hero, cover").
 */

const maxWidth = hero.photo.maxDisplayWidth
const CLASSIC_SIZES = `(min-width: ${maxWidth}px) ${maxWidth}px, 100vw`
const COVER_SIZES =
  '(min-width: 64rem) and (min-aspect-ratio: 5/4) 40rem, (min-width: 30rem) 36rem, 120vw'

export const heroPhotoSizes = hero.design === 'cover' ? COVER_SIZES : CLASSIC_SIZES

/* The tag that makes the browser fetch the hero photo before it reads the styles. */
export function heroPhotoPreload() {
  const webp = webpSet(hero.photo.src, hero.photo.width)
  return webp
    ? `<link rel="preload" as="image" type="image/webp" imagesrcset="${webp}" imagesizes="${heroPhotoSizes}" fetchpriority="high" />`
    : undefined
}
