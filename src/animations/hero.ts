import { gsap, SplitText } from './gsap'

export function animateHero(container: HTMLElement) {
  const media = gsap.matchMedia()
  const select = gsap.utils.selector(container)

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const background = select('[data-hero="background"]')
      const eyebrow = select('[data-hero="eyebrow"]')
      const title = select('[data-hero="title"]')
      const line = select('[data-hero="line"]')
      const lineShine = select('.hero-line-shine')
      const description = select('[data-hero="description"]')
      const actions = select('[data-hero="actions"] > *')
      const scroll = select('[data-hero="scroll"]')

      const split = SplitText.create(title, {
        type: 'words',
        mask: 'words',
      })

      gsap.set(background, {
        scale: 1.12,
      })

      gsap.set(eyebrow, {
        y: 25,
        autoAlpha: 0,
      })

      gsap.set(split.words, {
        yPercent: 110,
        opacity: 0,
      })

      gsap.set(line, {
        autoAlpha: 0,
      })

      gsap.set(description, {
        y: 15,
      })

      gsap.set(actions, {
        y: 28,
        autoAlpha: 0,
        scale: 0.96,
      })

      gsap.set(scroll, {
        autoAlpha: 0,
        y: -10,
      })

      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      })

      timeline
        .to(background, {
          scale: 1,
          duration: 3,
          ease: 'power2.out',
        }, 0)

        .to(eyebrow, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
        }, 0.55)

        .to(split.words, {
          yPercent: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.12,
          ease: 'power4.out',
        }, 0.85)

        .to(line, {
          autoAlpha: 1,
          duration: 0.2,
          onStart: () => {
            lineShine.forEach((element) => {
              element.classList.add('is-animated')
            })
          },
        }, 1.45)

        .to(description, {
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
        }, 0)

        .to(actions, {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.18,
          ease: 'power3.out',
        }, 2)

        .to(scroll, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
        }, 2.45)

      return () => {
        timeline.revert()
        split.revert()

        lineShine.forEach((element) => {
          element.classList.remove('is-animated')
        })
      }
    }
  )

  return () => media.revert()
}