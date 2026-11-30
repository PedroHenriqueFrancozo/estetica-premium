import { useRef } from 'react'
import { useGSAP } from '../animations/gsap'
import { animatePhilosophy } from '../animations/philosophy'

import goldenLily from '../assets/images/golden-lily.webp'

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!sectionRef.current) return

    return animatePhilosophy(sectionRef.current)
  }, { scope: sectionRef })

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative isolate overflow-hidden
        py-28 md:py-36 lg:py-44
        bg-wine-dark border-y border-gold/10"
    >
      {/* fundo iluminado */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute left-1/2 top-1/2
            -translate-x-1/2 -translate-y-1/2
            w-[720px] h-[420px]
            rounded-full bg-wine/60 blur-[140px]"
        />

        <div
          className="absolute bottom-0 left-1/2
            -translate-x-1/2
            w-[520px] h-[220px]
            rounded-full bg-gold/8 blur-[120px]"
        />
      </div>

      {/* flor esquerda */}
      <img
        data-philosophy="left"
        src={goldenLily}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute left-[-30px] md:left-[10px]
          bottom-[-20px] w-[220px] md:w-[260px] lg:w-[320px]
          opacity-20 pointer-events-none select-none"
      />

      {/* flor direita */}
      <img
        data-philosophy="right"
        src={goldenLily}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute right-[-30px] md:right-[10px]
          top-[-10px] w-[220px] md:w-[260px] lg:w-[320px]
          opacity-20 pointer-events-none select-none
          scale-x-[-1]"
      />

      {/* conteúdo */}
      <div
        className="relative z-10 max-w-4xl
          mx-auto px-6 text-center"
      >
        <div
          data-philosophy="eyebrow"
          className="flex items-center justify-center
            gap-4 mb-8"
        >
          <span className="w-8 h-px bg-gold/70" />

          <span
            className="text-gold text-xs uppercase
              tracking-[0.3em]"
          >
            Minha filosofia
          </span>

          <span className="w-8 h-px bg-gold/70" />
        </div>

        <h2
          data-philosophy="title"
          className="font-serif text-5xl md:text-6xl
            lg:text-7xl leading-[1.1]
            font-medium text-ivory"
        >
          A beleza floresce quando

          <span className="block text-gold italic">
            o cuidado nasce de dentro.
          </span>
        </h2>

        <div
          data-philosophy="line"
          className="w-16 h-px bg-gold mx-auto my-10"
        />

        <p
          data-philosophy="description"
          className="max-w-xl mx-auto text-cream/75
            text-sm md:text-base leading-loose"
        >
          Acredito em uma estética que valoriza
          a individualidade, respeita cada jornada
          e transforma o autocuidado em uma
          experiência de bem-estar.
        </p>
      </div>
    </section>
  )
}