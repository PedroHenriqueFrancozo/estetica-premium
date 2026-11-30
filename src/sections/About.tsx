import { Flower2, Gem, Heart } from 'lucide-react'

import portrait from '../assets/images/portrait-editorial.webp'

import { useRef } from 'react'
import { useGSAP } from '../animations/gsap'
import { animateAbout } from '../animations/about'

const values = [
  {
    label: 'Bem-estar',
    icon: Flower2,
  },
  {
    label: 'Autoestima',
    icon: Gem,
  },
  {
    label: 'Cuidado',
    icon: Heart,
  },
]

export default function About() {
  const aboutRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!aboutRef.current) return

    return animateAbout(aboutRef.current)
  }, { scope: aboutRef })

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative overflow-hidden
        bg-wine-dark py-24 lg:py-32"
    >
      {/* Iluminação decorativa */}
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/3
          w-96 h-96 rounded-full
          bg-wine/40 blur-[120px]
          pointer-events-none"
      />

      <div
        className="relative max-w-7xl mx-auto
          px-6 lg:px-12"
      >
        <div
          className="grid grid-cols-1 lg:grid-cols-2
            items-center gap-16 lg:gap-24"
        >
          {/* Fotografia */}
          <div
            className="relative w-full max-w-md
              mx-auto lg:mx-0"
          >
            {/* Moldura decorativa */}
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3
                w-full h-full border border-gold/40
                rounded-t-full"
            />

            <div
              data-about="image"
              className="relative aspect-[4/5]
                overflow-hidden rounded-t-full
                border border-gold/30"
            >
              <img
                src={portrait}
                alt="Fotografia editorial ilustrativa de estética"
                loading="lazy"
                className="w-full h-full object-cover"
              />

              <div
                className="absolute inset-0
                  bg-linear-to-t from-wine-dark/30
                  to-transparent"
              />
            </div>

            {/* Identificação da fotografia */}
            <div
              className="absolute bottom-6 right-0
                bg-wine-dark/80 backdrop-blur-md
                border border-gold/30
                px-5 py-4"
            >
              <span className="font-serif text-2xl text-gold">
                Ana
              </span>

              <span
                className="block text-[9px] uppercase
                  tracking-[0.25em] text-cream/80"
              >
                Estudante de Estética
              </span>
            </div>
          </div>

          {/* Conteúdo */}
          <div>
            <div
              data-about="eyebrow"
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-px bg-gold" />

              <span
                className="text-gold text-xs uppercase
                  tracking-[0.25em]"
              >
                Sobre mim
              </span>
            </div>

            <h2
              data-about="title"
              className="font-serif text-5xl
                md:text-6xl lg:text-7xl
                font-medium leading-[1.05]"
            >
              Uma jornada de aprendizado

              <span className="block text-gold italic">
                e cuidado.
              </span>
            </h2>

            <div
              data-about="line"
              className="w-12 h-px bg-gold/70 my-8"
            />

            <div
              data-about="description"
              className="space-y-5 text-cream/75
                text-sm md:text-base leading-relaxed"
            >
              <p>
                Sou estudante de Estética e atuo na área
                com dedicação, carinho e vontade de
                evoluir a cada dia.
              </p>

              <p>
                Acredito que a estética vai além da
                aparência. É também sobre bem-estar,
                autoestima e respeito à individualidade
                de cada pessoa.
              </p>

              <p>
                Minha trajetória é construída por meio
                do aprendizado contínuo, da experiência
                profissional e da paixão pelo cuidado.
              </p>
            </div>

            {/* Valores */}
            <div
              className="grid grid-cols-3 mt-10
                pt-8 border-t border-gold/20
                divide-x divide-gold/20"
            >
              {values.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  data-about="value"
                  className="flex flex-col items-center
                    text-center gap-3 px-2"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.2}
                    className="text-gold"
                  />

                  <span
                    className="font-serif text-xl
                      md:text-2xl text-cream"
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}