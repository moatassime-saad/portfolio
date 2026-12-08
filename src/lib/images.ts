/*
 * scripts/images.mjs writes a smaller WebP copy of every PNG and JPG in
 * /public/media into /public/media/opt. This gives the path of that copy,
 * or nothing for a file that has none.
 */
export const webpOf = (file: string) => {
  const match = file.match(/^\/media\/([^/]+)\.(png|jpe?g)$/i)
  return match ? `/media/opt/${match[1]}.webp` : undefined
}
