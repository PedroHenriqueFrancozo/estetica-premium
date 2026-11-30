import { gsap, SplitText } from './gsap'

export function animateJourney(
  container: HTMLElement
) {
  const media = gsap.matchMedia()
  const select = gsap.utils.selector(container)

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const eyebrow = select('[data-journey="eyebrow"]')
      const title = select('[data-journey="title"]')
      const divider = select('[data-journey="divider"]')
      const description = select('[data-journey="description"]')

      const timeline = select('[data-journey="timeline"]')[0]

      const markers = select('[data-journey="marker"]')
      const markerFills = select('[data-journey="marker-fill"]')
      const numbers = select('[data-journey="number"]')
      const contents = select('[data-journey="content"]')

      const horizontalLine = select(
        '[data-journey="line-horizontal"]'
      )

      const verticalLine = select(
        '[data-journey="line-vertical"]'
      )

      const split = SplitText.create(title, {
        type: 'words',
        mask: 'words',
      })

      // Estados iniciais

      gsap.set([...eyebrow, ...description], {
        y: 25,
        autoAlpha: 0,
      })

      gsap.set(split.words, {
        yPercent: 110,
        opacity: 0,
      })

      gsap.set(divider, {
        scaleX: 0,
        transformOrigin: 'center center',
      })

      gsap.set(horizontalLine, {
        scaleX: 0,
      })

      gsap.set(verticalLine, {
        scaleY: 0,
      })

      gsap.set(contents, {
        y: 30,
        autoAlpha: 0,
      })

      // Animação do cabeçalho

      const headingTimeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },

        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      })

      headingTimeline
        .to(eyebrow, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
        }, 0)

        .to(split.words, {
          yPercent: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.12,
        }, 0.25)

        .to(divider, {
          scaleX: 1,
          duration: 1,
        }, 0.8)

        .to(description, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
        }, 1)

      // Animação vinculada à rolagem

      const journeyTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: timeline,
          start: 'top 95%',
          end: 'top 50%',
          scrub: 0.6,
        },
      })

      journeyTimeline
        .to(horizontalLine, {
          scaleX: 1,
          duration: 3,
          ease: 'none',
        }, 0)

        .to(verticalLine, {
          scaleY: 1,
          duration: 3,
          ease: 'none',
        }, 0)

      // Revelação progressiva das etapas

      markers.forEach((marker, index) => {
        const position =
          markers.length > 1
            ? (index / (markers.length - 1)) * 2.3
            : 0

        journeyTimeline

          .to(marker, {
            borderColor: '#C5A064',
            boxShadow: '0 0 24px #C5A06435',
            duration: 0.4,
          }, position)

          .to(markerFills[index], {
            opacity: 1,
            duration: 0.4,
          }, position)

          .to(numbers[index], {
            color: '#2C101B',
            duration: 0.4,
          }, position)

          .to(contents[index], {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: 'power2.out',
          }, position)
      })

      return () => {
        headingTimeline.revert()
        journeyTimeline.revert()
        split.revert()
      }
    }
  )

  return () => media.revert()
}