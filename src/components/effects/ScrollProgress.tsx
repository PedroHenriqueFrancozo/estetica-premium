import { useRef } from 'react'

import {
  gsap,
  useGSAP,
} from '../../animations/gsap'

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!progressRef.current) return

    gsap.fromTo(
      progressRef.current,
      {
        scaleX: 0,
      },
      {
        scaleX: 1,
        ease: 'none',

        scrollTrigger: {
          start: 0,
          end: 'max',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    )
  }, { scope: progressRef })

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0
        h-[2px] z-[100] pointer-events-none"
    >
      <div
        ref={progressRef}
        className="w-full h-full bg-gold
          origin-left
          shadow-[0_0_10px_#C5A064]"
      />
    </div>
  )
}