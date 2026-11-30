import { useRef } from 'react'

import { useGSAP } from '../animations/gsap'
import { animateClosing } from '../animations/closing'

import GoldParticles from '../components/effects/GoldParticles'
import GoldenGlow from '../components/effects/GoldenGlow'

import willowHero from '../assets/images/willow-hero.webp'

import { brand } from '../data/brand'

export default function Closing() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return

    return animateClosing(sectionRef.current)
  }, {
    scope: sectionRef,
  })

  return (
    <section
      ref={sectionRef}
      id="closing"
      className="relative isolate overflow-hidden
        min-h-[650px] lg:min-h-[750px]
        flex items-center justify-center
        py-28 bg-wine-dark"
    >
      {/* Imagem de fundo */}

      <div
        aria-hidden="true"
        className="absolute inset-0
          overflow-hidden pointer-events-none"
      >
        <img
          data-closing="background"
          src={willowHero}
          alt=""
          loading="lazy"
          className="absolute inset-0
            w-full h-full object-cover
            object-[65%_center]
            opacity-70"
        />
      </div>

      {/* Gradientes */}

      <div
        aria-hidden="true"
        className="absolute inset-0
          bg-wine-dark/55"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0
          bg-linear-to-b
          from-wine-dark
          via-transparent
          to-wine-dark"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0
          bg-linear-to-r
          from-wine-dark/70
          via-transparent
          to-wine-dark/40"
      />

      {/* Iluminação dinâmica */}

      <GoldenGlow
        className="bottom-0 right-[15%]
          w-[350px] h-[220px]
          lg:w-[600px] lg:h-[350px]"
      />

      {/* Partículas douradas */}

      <GoldParticles
        count={55}
        className="opacity-90"
      />

      {/* Conteúdo */}

      <div
        className="relative z-10
          max-w-5xl mx-auto
          px-6 text-center"
      >
        <div
          data-closing="eyebrow"
          className="flex items-center
            justify-center gap-4 mb-8"
        >
          <span className="w-8 h-px bg-gold/70" />

          <span
            className="text-gold text-xs
              uppercase tracking-[0.35em]"
          >
            {brand.name} · {brand.subtitle}
          </span>

          <span className="w-8 h-px bg-gold/70" />
        </div>

        <h2
          data-closing="title"
          className="font-serif font-medium
            text-5xl md:text-7xl lg:text-8xl
            leading-[1.05] text-ivory"
        >
          Beleza, cuidado e bem-estar

          <span className="block text-gold italic">
            em cada detalhe.
          </span>
        </h2>

        <div
          data-closing="line"
          className="w-16 h-px bg-gold
            mx-auto my-10"
        />

        <p
          data-closing="description"
          className="text-cream/85
            max-w-md mx-auto
            text-sm md:text-base
            leading-relaxed"
        >
          Uma jornada de aprendizado,
          propósito e transformação.
        </p>
      </div>
    </section>
  )
}