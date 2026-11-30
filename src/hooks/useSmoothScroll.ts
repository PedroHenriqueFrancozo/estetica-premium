import { useEffect } from 'react'
import Lenis from 'lenis'

import { gsap, ScrollTrigger } from '../animations/gsap'

export function useSmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let lenis: Lenis | null = null

    const update = (time: number) => {
      lenis?.raf(time * 1000)
    }

    const cleanup = () => {
      gsap.ticker.remove(update)

      lenis?.destroy()
      lenis = null
    }

    const initialize = () => {
      cleanup()

      if (motionPreference.matches) return

      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        syncTouch: false,
        anchors: {
          offset: -96,
        },
      })

      lenis.on('scroll', ScrollTrigger.update)

      gsap.ticker.add(update)

      ScrollTrigger.refresh()
    }

    initialize()

    motionPreference.addEventListener(
      'change',
      initialize
    )

    return () => {
      cleanup()

      motionPreference.removeEventListener(
        'change',
        initialize
      )
    }
  }, [])
}