// Writes a small WebP copy of every PNG and JPG in public/media into
// public/media/opt. The page offers the copy first and keeps the original
// for browsers that cannot read WebP. Runs before every dev start and build,
// so replacing a picture is all it takes.
import { mkdir, readdir, rm, stat } from 'node:fs/promises'
import sharp from 'sharp'

const source = 'public/media'
const target = 'public/media/opt'
await mkdir(target, { recursive: true })

const wanted = new Set()
for (const name of await readdir(source)) {
  const match = name.match(/^(.+)\.(png|jpe?g)$/i)
  if (!match) continue
  const from = `${source}/${name}`
  const to = `${target}/${match[1]}.webp`
  wanted.add(`${match[1]}.webp`)

  const [original, copy] = await Promise.all([stat(from), stat(to).catch(() => null)])
  if (copy && copy.mtimeMs >= original.mtimeMs) continue

  const done = await sharp(from).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(to)
  const kb = (bytes) => `${Math.round(bytes / 1024)} KB`
  console.log(`images: ${name} ${kb(original.size)} -> ${match[1]}.webp ${kb(done.size)}`)
}

// A copy whose original is gone goes too.
for (const name of await readdir(target)) {
  if (!wanted.has(name)) await rm(`${target}/${name}`)
}
