import { Build } from './components/Build'
import { Clients } from './components/Clients'
import { Contact } from './components/Contact'
import { HearMe } from './components/HearMe'
import { Hero } from './components/Hero'
import { Offer } from './components/Offer'
import { Support } from './components/Support'
import { Timeline } from './components/Timeline'
import { WithAi } from './components/WithAi'

/* The one-page site: nine chapters, in story order. */
function App() {
  return (
    <main>
      <Hero />
      <Offer />
      <Clients />
      <Build />
      <Timeline />
      <Support />
      <HearMe />
      <WithAi />
      <Contact />
    </main>
  )
}

export default App
