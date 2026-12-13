import './font.css'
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

// A video loads only when its play button is clicked. In a large box it
// plays in place. In a small box (a card) it opens in the large player over
// the page, and the card keeps its still and its button.
// A phone, a slow connection or a browser set to save data gets the lighter
// copy of the video, when there is one.
type Connection = { saveData?: boolean; effectiveType?: string }

const theater = document.querySelector<HTMLDialogElement>('#theater')
const stage = theater?.querySelector<HTMLElement>('.theater__frame')
let opener: HTMLElement | undefined

document.addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLElement>('[data-video]')
  if (!button) return
  const frame = button.parentElement!
  const still = frame.querySelector('img')
  const network = (navigator as Navigator & { connection?: Connection }).connection
  const light =
    matchMedia('(max-width: 48rem)').matches ||
    network?.saveData === true ||
    (network?.effectiveType ?? '4g') !== '4g'

  const video = document.createElement('video')
  video.src = (light && button.dataset.videoSmall) || button.dataset.video!
  // The still already on the screen stays until the first frame is ready.
  if (still) video.poster = still.currentSrc || still.src
  video.controls = true
  video.autoplay = true
  video.playsInline = true

  const title = button.dataset.videoTheater
  if (title === undefined || !theater || !stage) {
    frame.replaceChildren(video)
    return
  }
  theater.querySelector('.theater__title')!.textContent = title
  theater.style.setProperty('--ratio', frame.style.getPropertyValue('--ratio'))
  stage.replaceChildren(video)
  opener = button
  theater.showModal()
  // The space bar and the arrow keys go to the video, not to "Close".
  video.focus()
})

// The large player closes with its button, with the Escape key (the browser
// does that one) or with a click on the dark area around it.
theater?.addEventListener('click', (event) => {
  const target = event.target as Element
  if (target === theater || target.closest('[data-theater-close]')) theater.close()
})

// Closed: the video stops, stops downloading and leaves the page.
theater?.addEventListener('close', () => {
  const video = stage?.querySelector('video')
  if (video) {
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
  stage?.replaceChildren()
  opener?.focus()
})
