import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

type ButtonProps = {
  children: ReactNode
  href: string
  variant?: 'primary' | 'outline'
  showArrow?: boolean
  className?: string
}

export default function Button({
  children,
  href,
  variant = 'primary',
  showArrow = true,
  className = '',
}: ButtonProps) {
  const variants = {
    primary: `
      bg-gold text-wine-dark border-gold
      hover:bg-cream hover:border-cream
      hover:shadow-[0_10px_30px_rgba(197,160,100,0.25)]
    `,
    outline: `
      bg-transparent text-gold border-gold/60
      hover:bg-gold/10 hover:border-gold
      hover:shadow-[0_10px_30px_rgba(197,160,100,0.12)]
    `,
  }

  return (
    <a
      href={href}
      className={`hero-button group relative inline-flex items-center
        justify-center gap-4 overflow-hidden
        px-7 py-3.5 rounded-full border
        text-sm font-medium
        transition-[background-color,border-color,color,box-shadow,transform]
        duration-500
        motion-safe:hover:-translate-y-0.5
        ${variants[variant]} ${className}`}
    >
      <span className="button-shine" />

      <span className="relative z-10">
        {children}
      </span>

      {showArrow && (
        <ArrowRight
          size={16}
          className="relative z-10 transition-transform duration-500
            motion-safe:group-hover:translate-x-1"
        />
      )}
    </a>
  )
}