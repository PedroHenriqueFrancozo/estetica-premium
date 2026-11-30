import willowMark from '../../assets/branding/willow-mark.svg'
import { brand } from '../../data/brand'

type LogoProps = {
  className?: string
}

export default function Logo({
  className = '',
}: LogoProps) {
  return (
    <a
      href="#home"
      aria-label={`${brand.name} — Início`}
      className={`inline-flex items-center gap-3 group ${className}`}
    >
      <img
        src={willowMark}
        alt=""
        className="w-14 h-14 md:w-16 md:h-16
          transition-transform duration-500
          motion-safe:group-hover:scale-105"
      />

      <div className="flex flex-col">
        <span className="font-serif text-[28px]
          font-medium uppercase leading-none
          tracking-[0.15em] text-ivory">

          {brand.name}

        </span>

        <span className="text-[9px] uppercase
          tracking-[0.35em] text-gold mt-1">

          {brand.subtitle}

        </span>
      </div>
    </a>
  )
}