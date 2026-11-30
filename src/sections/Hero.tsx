import { ChevronDown } from 'lucide-react'

import HeroBackground from '../components/hero/HeroBackground'
import Button from '../components/ui/Button'
import { brand } from '../data/brand'

import { useRef } from 'react'
import { useGSAP } from '../animations/gsap'
import { animateHero } from '../animations/hero'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!heroRef.current) return

    return animateHero(heroRef.current)
  }, { scope: heroRef })

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-svh
        flex items-center overflow-hidden
        pt-28 pb-24"
    >
      <HeroBackground />

      {/* Conteúdo principal */}
      <div
        className="relative z-10 w-full
          max-w-7xl mx-auto px-6 lg:px-12"
      >
        <div className="max-w-2xl">

          {/* Identificação */}
          <div
            data-hero="eyebrow"
            className="flex items-center gap-3 mb-7"
          >
            <span className="w-8 h-px bg-gold" />

            <span
              className="text-gold text-[10px]
                sm:text-xs uppercase tracking-[0.25em]"
            >
              Estética · Beleza · Bem-estar
            </span>
          </div>

          {/* Título */}
          <h1
            data-hero="title"
            className="font-serif font-medium
              text-6xl sm:text-7xl lg:text-8xl
              leading-[0.95] text-ivory"
          >
            Cuidar de você

            <span className="block text-gold italic mt-2">
              é florescer.
            </span>
          </h1>

          {/* Linha decorativa */}
          <div
            data-hero="line"
            className="relative w-16 h-px my-8 overflow-hidden bg-gold/35"
          >
            <span className="hero-line-shine absolute inset-0 bg-gold" />
          </div>

          {/* Descrição */}
          <p
            data-hero="description"
            className="max-w-md text-cream/85
              text-sm md:text-base leading-relaxed"
          >
            {brand.description}
          </p>

          {/* Botões */}
          <div
            data-hero="actions"
            className="flex flex-col sm:flex-row items-start gap-4 mt-10"
          >
            <Button href="#about">
              Conheça minha trajetória
            </Button>

            <Button
              href="#knowledge"
              variant="outline"
              showArrow={false}
            >
              Ver conhecimentos
            </Button>
          </div>

        </div>
      </div>

      {/* Indicador de rolagem */}
      <a
        href="#about"
        aria-label="Conhecer a próxima seção"
        className="absolute z-10 bottom-8
          left-1/2 -translate-x-1/2
          flex flex-col items-center
          gap-2 text-gold/70
          hover:text-gold transition-colors"
      >
        <span
          className="text-[9px] uppercase
            tracking-[0.3em]"
        >
          Explore
        </span>

        <ChevronDown
          size={20}
          strokeWidth={1}
          className="motion-safe:animate-bounce"
        />
      </a>
    </section>
  )
}