import type { CSSProperties } from 'react'
import { hero } from '../content'

/*
 * Hands the photo's facts from content.ts to the CSS, which sizes the name and
 * places the head from them. Replacing the photo never touches a component.
 */
export const heroPhotoVars = {
  '--photo-w': hero.photo.width,
  '--photo-h': hero.photo.height,
  '--photo-max': `${hero.photo.maxDisplayWidth}px`,
  '--hair-top': hero.photo.hairTop,
  '--crop': hero.photo.cropLine,
} as CSSProperties
