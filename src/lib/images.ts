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
 * How wide the hero photo is drawn (styles.css, --pw): 118% of the screen on
 * a phone, and never wider than maxDisplayWidth.
 */

const maxWidth = hero.photo.maxDisplayWidth
export const heroPhotoSizes = `(min-width: ${Math.ceil(maxWidth / 1.18)}px) ${maxWidth}px, 118vw`

/* The tag that makes the browser fetch the hero photo before it reads the styles. */
export function heroPhotoPreload() {
  const webp = webpSet(hero.photo.src, hero.photo.width)
  return webp
    ? `<link rel="preload" as="image" type="image/webp" imagesrcset="${webp}" imagesizes="${heroPhotoSizes}" fetchpriority="high" />`
    : undefined
}
