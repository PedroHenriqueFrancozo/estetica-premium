import type { journey } from '../../data/journey'

type JourneyCardProps = {
  step: (typeof journey)[number]
}

export default function JourneyCard({
  step,
}: JourneyCardProps) {
  const Icon = step.icon

  return (
    <article
      className="relative flex gap-6
        md:flex-col md:items-center
        md:text-center"
    >
      {/* Marcador da timeline */}

      <div
        data-journey="marker"
        className="relative z-10 shrink-0
          w-14 h-14 rounded-full
          bg-wine-dark border border-gold/40
          flex items-center justify-center"
      >
        <div
          data-journey="marker-fill"
          className="absolute inset-0
            rounded-full bg-gold opacity-0"
        />

        <span
          data-journey="number"
          className="relative z-10
            font-serif text-xl text-gold"
        >
          {step.number}
        </span>
      </div>

      {/* Conteúdo da etapa */}

      <div
        data-journey="content"
        className="group flex flex-col
          items-start md:items-center
          md:pt-6 pb-8 md:pb-0"
      >
        <div
          className="w-16 h-16 rounded-full
            border border-gold/20
            bg-gold/5 text-gold
            flex items-center justify-center
            mb-6
            transition-colors duration-500
            group-hover:bg-gold/15"
        >
          <Icon
            size={30}
            strokeWidth={1.2}
          />
        </div>

        <h3
          className="font-serif text-3xl
            lg:text-4xl text-ivory
            leading-tight mb-4"
        >
          {step.title}
        </h3>

        <div
          className="w-8 h-px bg-gold/60
            mb-5 transition-[width]
            duration-500 group-hover:w-16"
        />

        <p
          className="max-w-xs text-sm
            text-cream/75 leading-relaxed"
        >
          {step.description}
        </p>
      </div>
    </article>
  )
}