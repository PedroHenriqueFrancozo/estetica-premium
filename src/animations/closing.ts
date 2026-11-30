import { gsap, SplitText } from './gsap'

export function animateClosing(
  container: HTMLElement
) {
  const media = gsap.matchMedia()
  const select = gsap.utils.selector(container)

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const background = select('[data-closing="background"]')
      const eyebrow = select('[data-closing="eyebrow"]')
      const title = select('[data-closing="title"]')
      const line = select('[data-closing="line"]')
      const description = select('[data-closing="description"]')

      const split = SplitText.create(title, {
        type: 'words',
        mask: 'words',
      })

      gsap.set([...eyebrow, ...description], {
        y: 30,
        autoAlpha: 0,
      })

      gsap.set(split.words, {
        yPercent: 110,
        opacity: 0,
      })

      gsap.set(line, {
        scaleX: 0,
        transformOrigin: 'center center',
      })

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
        .to(eyebrow, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
        }, 0)

        .to(split.words, {
          yPercent: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.1,
        }, 0.35)

        .to(line, {
          scaleX: 1,
          duration: 1.4,
        }, 1.3)

        .to(description, {
          y: 0,
          autoAlpha: 1,
          duration: 1.3,
        }, 1.6)

      // Parallax cinematográfico do salgueiro

      gsap.fromTo(
        background,
        {
          scale: 1.15,
          yPercent: -4,
        },
        {
          scale: 1,
          yPercent: 0,
          ease: 'none',

          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1.5,
          },
        }
      )

      return () => {
        timeline.revert()
        split.revert()
      }
    }
  )

  return () => media.revert()
}