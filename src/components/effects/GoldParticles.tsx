import { useMemo } from 'react'
import type { CSSProperties } from 'react'

type GoldParticlesProps = {
  count?: number
  className?: string
}

export default function GoldParticles({
  count = 45,
  className = '',
}: GoldParticlesProps) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      left: (index * 37.31) % 100,
      size: 1 + (index % 7) * 0.45,
      duration: 8 + (index % 10),
      delay: -(index * 0.83),
      drift: ((index * 17) % 90) - 45,
      opacity: 0.4 + (index % 5) * 0.12,
    }))
  }, [count])

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden
        pointer-events-none ${className}`}
    >
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="gold-particle"
          style={
            {
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,

              '--particle-duration':
                `${particle.duration}s`,

              '--particle-delay':
                `${particle.delay}s`,

              '--particle-drift':
                `${particle.drift}px`,

              '--particle-opacity':
                particle.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}