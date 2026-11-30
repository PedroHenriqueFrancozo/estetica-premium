import type { Practice } from '../../data/practices'

type PracticeCardProps = {
  practice: Practice
}

export default function PracticeCard({
  practice,
}: PracticeCardProps) {
  const Icon = practice.icon

  return (
    <article
      data-practice-card
      className="group relative min-h-80
        rounded-xl overflow-hidden isolate
        border border-gold/20 bg-wine
        transition-[border-color,box-shadow]
        duration-500 hover:border-gold/60
        hover:shadow-[0_0_30px_#C5A06415]"
    >
      {/* Fotografia */}
      {practice.image && (
        <img
          src={practice.image}
          alt=""
          loading="lazy"
          className="absolute inset-0
          w-full h-full object-cover
          brightness-90
          transition-[transform,filter]
          duration-700
          group-hover:brightness-110
          motion-safe:group-hover:scale-110"
        />
      )}

      {/* Gradientes */}
      <div
        aria-hidden="true"
        className="absolute inset-0
          bg-linear-to-t
          from-wine-dark
          via-wine-dark/65
          to-wine-dark/5"
      />

      {/* Iluminação decorativa */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20
          w-48 h-48 rounded-full
          bg-gold/10 blur-[65px]
          opacity-0 group-hover:opacity-100
          transition-opacity duration-700"
      />

      {/* Conteúdo */}
      <div
        className="relative z-10 flex flex-col
          justify-end min-h-80 p-7"
      >
        <div
          className="w-12 h-12 rounded-full
            border border-gold/30 bg-wine-dark/30
            flex items-center justify-center
            mb-5 text-gold
            transition-colors duration-500
            group-hover:bg-gold
            group-hover:text-wine-dark"
        >
          <Icon size={23} strokeWidth={1.3} />
        </div>

        <h3
          className="font-serif text-3xl
            leading-tight text-ivory mb-3"
        >
          {practice.title}
        </h3>

        <div
          className="w-8 h-px bg-gold/60 mb-4
            transition-[width] duration-500
            group-hover:w-16"
        />

        <p
          className="text-sm leading-relaxed
            text-cream/75"
        >
          {practice.description}
        </p>
      </div>
    </article>
  )
}