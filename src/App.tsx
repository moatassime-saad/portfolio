import { Build } from './components/Build'
import { Clients } from './components/Clients'
import { Contact } from './components/Contact'
import { HearMe } from './components/HearMe'
import { Hero } from './components/Hero'
import { HeroCover } from './components/HeroCover'
import { Theater } from './components/Media'
import { Offer } from './components/Offer'
import { Support } from './components/Support'
import { Timeline } from './components/Timeline'
import { WithAi } from './components/WithAi'
import { hero } from './content'

/* The one-page site: nine chapters, in story order. The hero has two
   designs, chosen in content.ts (hero.design). After them, the large player
   that the videos of the small cards open in. */
function App() {
  return (
    <>
      <main>
        {hero.design === 'cover' ? <HeroCover /> : <Hero />}
        <Offer />
        <Clients />
        <Build />
        <Timeline />
        <Support />
        <HearMe />
        <WithAi />
        <Contact />
      </main>
      <Theater />
    </>
  )
}

export default App
