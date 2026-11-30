import { gsap } from './gsap'

export function animateKnowledge(container: HTMLElement) {
  const media = gsap.matchMedia()
  const select = gsap.utils.selector(container)

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const heading = select('[data-knowledge="heading"]')
      const filters = select('[data-knowledge="filters"] > button')

      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },

        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      })

      timeline
        .fromTo(
          heading,
          {
            y: 35,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.2,
          }
        )

        .fromTo(
          filters,
          {
            y: 20,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.12,
          },
          0.6
        )
    }
  )

  return () => media.revert()
}

export function animatePracticeCards(
  container: HTMLElement
) {
  const media = gsap.matchMedia()

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const cards = container.querySelectorAll(
        '[data-practice-card]'
      )

      if (!cards.length) return

      gsap.fromTo(
        cards,
        {
          y: 40,
          autoAlpha: 0,
          scale: 0.96,
        },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out',

          clearProps: 'transform,opacity,visibility',

          scrollTrigger: {
            trigger: container,
            start: 'top 90%',
            once: true,
          },
        }
      )
    }
  )

  return () => media.revert()
}