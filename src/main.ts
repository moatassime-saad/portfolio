import '@fontsource-variable/archivo/wdth.css'
import './styles.css'
import { yearsSince } from './lib/time'

/*
 * All the script the site ships. The page arrives as finished HTML: React
 * draws it when the site is built and is never sent to the browser.
 */

// Counts of years were right on the day of the build. Bring them up to date.
const today = new Date()
for (const count of document.querySelectorAll<HTMLElement>('[data-years-since]')) {
  const [year, month] = count.dataset.yearsSince!.split('-').map(Number)
  count.textContent = String(yearsSince({ year, month }, today))
}

// The timeline marks share one size, set by the longest of them.
const track = document.querySelector<HTMLElement>('.track--timeline')
if (track) {
  const marks = [...track.querySelectorAll('.timeline__mark')]
  track.style.setProperty('--mark-chars', String(Math.max(...marks.map((mark) => mark.textContent!.length))))
}

// A video loads only when its play button is clicked, then plays in place.
document.addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLElement>('[data-video]')
  if (!button) return
  const video = document.createElement('video')
  video.src = button.dataset.video!
  if (button.dataset.poster) video.poster = button.dataset.poster
  video.controls = true
  video.autoplay = true
  video.playsInline = true
  button.parentElement!.replaceChildren(video)
})
