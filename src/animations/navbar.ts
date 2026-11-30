import { gsap } from './gsap'

export function animateNavbar(element: HTMLElement) {
  const media = gsap.matchMedia()

  media.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      gsap.set(element, {
        y: -25,
        autoAlpha: 0,
      })

      gsap.to(element, {
        y: 0,
        autoAlpha: 1,
        duration: 1.6,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      })
    }
  )

  return () => media.revert()
}