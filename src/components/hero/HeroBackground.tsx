import willowHero from '../../assets/images/willow-hero.webp'

import GoldParticles from '../effects/GoldParticles'
import GoldenGlow from '../effects/GoldenGlow'

export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden
        pointer-events-none"
    >
      {/* Imagem principal */}
      <img
        data-hero="background"
        src={willowHero}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 w-full h-full
          object-cover object-[65%_center]
          md:object-center"
      />

      {/* Iluminação próxima às raízes */}
      <GoldenGlow
        className="bottom-0 right-[10%]
          w-[300px] h-[200px]
          md:w-[500px] md:h-[300px]"
      />

      {/* Gradiente horizontal */}
      <div
        className="absolute inset-0
          bg-linear-to-r
          from-wine-dark/95
          via-wine-dark/40
          to-transparent"
      />

      {/* Gradiente inferior */}
      <div
        className="absolute inset-0
          bg-linear-to-t
          from-wine-dark
          via-transparent
          to-transparent"
      />

      {/* Gradiente superior */}
      <div
        className="absolute inset-x-0 top-0 h-40
          bg-linear-to-b
          from-wine-dark/70
          to-transparent"
      />

      {/* Partículas douradas */}
      <GoldParticles
        count={45}
        className="opacity-80"
      />
    </div>
  )
}