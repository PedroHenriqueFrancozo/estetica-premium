type GoldenGlowProps = {
  className?: string
}

export default function GoldenGlow({
  className = '',
}: GoldenGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={`golden-glow absolute
        pointer-events-none rounded-full
        bg-gold blur-[100px]
        ${className}`}
    />
  )
}