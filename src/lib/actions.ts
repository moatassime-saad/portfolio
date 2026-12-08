import type { Action } from '../content'

/*
 * The CV link shows only while /public/cv.pdf exists, so the site never
 * offers a file it does not have. Put the file there and the link appears.
 */
export const available = (actions: Action[]) =>
  actions.filter((action) => action.id !== 'cv' || __HAS_CV__)
