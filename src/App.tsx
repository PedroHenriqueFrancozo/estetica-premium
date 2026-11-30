import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/effects/ScrollProgress'

import Hero from './sections/Hero'
import About from './sections/About'
import Knowledge from './sections/Knowledge'
import Philosophy from './sections/Philosophy'
import Journey from './sections/Journey'
import Closing from './sections/Closing'

import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Knowledge />
        <Philosophy />
        <Journey />
        <Closing />
      </main>

      <Footer />
    </>
  )
}