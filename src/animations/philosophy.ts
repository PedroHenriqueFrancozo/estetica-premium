import { gsap, SplitText } from './gsap'

export function animatePhilosophy(
  container: HTMLElement
) {
  const media = gsap.matchMedia()
  const select = gsap.utils.selector(container)

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const eyebrow = select('[data-philosophy="eyebrow"]')
      const title = select('[data-philosophy="title"]')
      const line = select('[data-philosophy="line"]')
      const description = select('[data-philosophy="description"]')

      const split = SplitText.create(title, {
        type: 'words',
        mask: 'words',
      })

      gsap.set([eyebrow, description], {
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
          start: 'top 75%',
          once: true,
        },
      })

      timeline

        .to(eyebrow, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
        }, 0)

        .to(split.words, {
          yPercent: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.09,
        }, 0.3)

        .to(line, {
          scaleX: 1,
          duration: 1.2,
        }, 1)

        .to(description, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
        }, 1.25)

      // Parallax dos elementos decorativos

      gsap.fromTo(
        select('[data-philosophy="left"]'),
        { y: -60 },
        {
          y: 60,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        }
      )

      gsap.fromTo(
        select('[data-philosophy="right"]'),
        { y: 60 },
        {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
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