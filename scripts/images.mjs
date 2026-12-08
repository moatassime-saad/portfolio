// Writes small WebP copies of every PNG and JPG in public/media into
// public/media/opt: one at the full size and one for each width below.
// The page offers them first and keeps the original for browsers that cannot
// read WebP. Runs before every dev start and build, so replacing a picture is
// all it takes.
import { mkdir, readdir, rm, stat } from 'node:fs/promises'
import sharp from 'sharp'

// Keep this list the same as in src/lib/images.ts.
const SMALLER_WIDTHS = [560, 880]

const source = 'public/media'
const target = 'public/media/opt'
await mkdir(target, { recursive: true })

const wanted = new Set()
for (const name of await readdir(source)) {
  const match = name.match(/^(.+)\.(png|jpe?g)$/i)
  if (!match) continue
  const from = `${source}/${name}`
  const original = await stat(from)
  const { width } = await sharp(from).metadata()

  for (const size of [...SMALLER_WIDTHS.filter((w) => w < width), width]) {
    const copy = size === width ? `${match[1]}.webp` : `${match[1]}-${size}.webp`
    wanted.add(copy)
    const existing = await stat(`${target}/${copy}`).catch(() => null)
    if (existing && existing.mtimeMs >= original.mtimeMs) continue

    const done = await sharp(from)
      .resize({ width: size })
      .webp({ quality: 82, alphaQuality: 90, effort: 6 })
      .toFile(`${target}/${copy}`)
    console.log(`images: ${name} -> ${copy} ${Math.round(done.size / 1024)} KB`)
  }
}

// A copy whose original is gone goes too.
for (const name of await readdir(target)) {
  if (!wanted.has(name)) await rm(`${target}/${name}`)
}
