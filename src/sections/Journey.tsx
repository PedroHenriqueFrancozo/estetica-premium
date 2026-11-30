import { useRef } from 'react'

import JourneyCard from '../components/ui/JourneyCard'
import { journey } from '../data/journey'

import { useGSAP } from '../animations/gsap'
import { animateJourney } from '../animations/journey'

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return

    return animateJourney(sectionRef.current)
  }, {
    scope: sectionRef,
  })

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative isolate overflow-hidden
        py-24 lg:py-36
        bg-linear-to-b
        from-wine-dark via-wine/30
        to-wine-dark"
    >
      {/* Iluminação decorativa */}

      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2
          -translate-x-1/2
          w-[600px] h-[350px]
          rounded-full bg-wine/40
          blur-[140px] pointer-events-none"
      />

      <div
        className="relative max-w-7xl
          mx-auto px-6 lg:px-12"
      >
        {/* Cabeçalho */}

        <div
          className="max-w-2xl mx-auto
            text-center mb-20"
        >
          <div
            data-journey="eyebrow"
            className="flex items-center
              justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-gold/70" />

            <span
              className="text-gold text-xs
                uppercase tracking-[0.25em]"
            >
              Em constante evolução
            </span>

            <span className="w-8 h-px bg-gold/70" />
          </div>

          <h2
            data-journey="title"
            className="font-serif text-5xl
              md:text-6xl lg:text-7xl
              leading-tight font-medium"
          >
            Construindo

            <span className="block text-gold italic">
              meu futuro.
            </span>
          </h2>

          <div
            data-journey="divider"
            className="w-12 h-px bg-gold
              mx-auto my-7"
          />

          <p
            data-journey="description"
            className="text-cream/75
              text-sm md:text-base
              leading-relaxed"
          >
            Uma trajetória movida pela dedicação,
            pelo conhecimento e pela paixão
            pela estética.
          </p>
        </div>

        {/* Timeline */}

        <div
          data-journey="timeline"
          className="relative"
        >
          {/* Linha horizontal - desktop */}

          <div
            aria-hidden="true"
            className="hidden md:block absolute
              top-7 left-[16.6667%]
              right-[16.6667%]
              h-px bg-gold/20"
          >
            <div
              data-journey="line-horizontal"
              className="absolute inset-0
                bg-gold origin-left
                shadow-[0_0_10px_#C5A064]"
            />
          </div>

          {/* Linha vertical - mobile */}

          <div
            aria-hidden="true"
            className="md:hidden absolute
              left-7 top-7 bottom-7
              w-px bg-gold/20"
          >
            <div
              data-journey="line-vertical"
              className="absolute inset-0
                bg-gold origin-top
                shadow-[0_0_10px_#C5A064]"
            />
          </div>

          {/* Etapas */}

          <div
            className="relative grid
              grid-cols-1 md:grid-cols-3
              gap-y-10"
          >
            {journey.map((step) => (
              <JourneyCard
                key={step.id}
                step={step}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}