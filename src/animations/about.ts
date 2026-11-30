import { gsap } from './gsap'

export function animateAbout(container: HTMLElement) {
  const media = gsap.matchMedia()
  const select = gsap.utils.selector(container)

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const image = select('[data-about="image"]')
      const eyebrow = select('[data-about="eyebrow"]')
      const title = select('[data-about="title"]')
      const line = select('[data-about="line"]')
      const description = select('[data-about="description"]')
      const values = select('[data-about="value"]')

      gsap.set(image, {
        clipPath: 'inset(100% 0 0 0)',
      })

      gsap.set([eyebrow, title, description, values], {
        y: 30,
        autoAlpha: 0,
      })

      gsap.set(line, {
        scaleX: 0,
        transformOrigin: 'left center',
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
        .to(image, {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.8,
        }, 0)

        .to(eyebrow, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
        }, 0.2)

        .to(title, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
        }, 0.45)

        .to(line, {
          scaleX: 1,
          duration: 1,
        }, 0.8)

        .to(description, {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
        }, 0.9)

        .to(values, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.18,
        }, 1.3)
    }
  )

  return () => media.revert()
}