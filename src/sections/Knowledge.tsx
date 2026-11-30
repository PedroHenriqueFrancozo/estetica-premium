
import { useState, useRef } from 'react'

import PracticeCard from '../components/ui/PracticeCard'

import {
  practices,
  practiceCategories,
} from '../data/practices'

import type { PracticeFilter } from '../data/practices'

import { useGSAP } from '../animations/gsap'

import {
  animateKnowledge,
  animatePracticeCards,
} from '../animations/knowledge'

export default function Knowledge() {
  const [activeFilter, setActiveFilter] =
    useState<PracticeFilter>('all')

  const knowledgeRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  // Filtragem dos procedimentos
  const filteredPractices =
    activeFilter === 'all'
      ? practices
      : practices.filter((practice) =>
          practice.categories.includes(activeFilter)
        )

  // Animação do título e dos filtros
  useGSAP(() => {
    if (!knowledgeRef.current) return

    return animateKnowledge(knowledgeRef.current)
  }, {
    scope: knowledgeRef,
  })

  // Animação dos cards e troca de categorias
  useGSAP(() => {
    if (!cardsRef.current) return

    return animatePracticeCards(cardsRef.current)
  }, {
    scope: cardsRef,
    dependencies: [activeFilter],
    revertOnUpdate: true,
  })

  return (
    <section
      ref={knowledgeRef}
      id="knowledge"
      className="relative overflow-hidden
        py-24 lg:py-32
        bg-linear-to-b
        from-wine-dark via-wine/40
        to-wine-dark"
    >
      <div
        className="relative max-w-7xl
          mx-auto px-6 lg:px-12"
      >

        {/* Título da seção */}

        <div
          data-knowledge="heading"
          className="max-w-2xl mx-auto
            text-center mb-12"
        >
          <div
            className="flex items-center
              justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-gold" />

            <span
              className="text-gold text-xs
                uppercase tracking-[0.25em]"
            >
              Conhecimentos e práticas
            </span>

            <span className="w-8 h-px bg-gold" />
          </div>

          <h2
            className="font-serif text-5xl
              md:text-6xl lg:text-7xl leading-tight"
          >
            A arte de{' '}

            <span className="text-gold italic">
              cuidar.
            </span>
          </h2>

          <p
            className="text-cream/75
              leading-relaxed mt-5
              text-sm md:text-base"
          >
            Conheça as técnicas e os procedimentos
            que fazem parte da minha formação
            e experiência profissional na área
            de estética.
          </p>
        </div>

        {/* Filtros de categorias */}

        <div
          data-knowledge="filters"
          role="group"
          aria-label="Filtrar conhecimentos"
          className="flex flex-wrap justify-center
            gap-3 mb-12"
        >
          {practiceCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={
                activeFilter === category.id
              }
              onClick={() =>
                setActiveFilter(category.id)
              }
              className={`px-6 py-3 rounded-full
                border text-sm cursor-pointer
                transition-colors duration-300
                ${
                  activeFilter === category.id
                    ? 'bg-gold text-wine-dark border-gold'
                    : 'border-gold/30 text-gold hover:bg-gold/10'
                }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Grid dos procedimentos */}

        <div
          ref={cardsRef}
          className="grid grid-cols-1
            sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPractices.map((practice) => (
            <PracticeCard
              key={practice.id}
              practice={practice}
            />
          ))}
        </div>

        {/* Informação profissional */}

        <p
          className="text-center text-xs
            text-cream/70 max-w-xl mx-auto
            mt-12 leading-relaxed"
        >
          Os procedimentos apresentados fazem parte
          da minha formação e experiência profissional.
          Esta página possui caráter de apresentação
          pessoal e não oferece agendamentos
          independentes.
        </p>

      </div>
    </section>
  )
}
