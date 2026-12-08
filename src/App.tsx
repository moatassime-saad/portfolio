import { Beyond } from './components/Beyond'
import { Build } from './components/Build'
import { Contact } from './components/Contact'
import { HearMe } from './components/HearMe'
import { Hero } from './components/Hero'
import { Support } from './components/Support'
import { Timeline } from './components/Timeline'
import { WithAi } from './components/WithAi'

/* The one-page site: eight chapters, in story order. */
function App() {
  return (
    <main>
      <Hero />
      <Timeline />
      <Build />
      <Support />
      <HearMe />
      <Beyond />
      <WithAi />
      <Contact />
    </main>
  )
}

export default App
