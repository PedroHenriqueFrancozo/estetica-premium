import { ArrowUp } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'

import Logo from '../ui/Logo'

import { brand } from '../../data/brand'
import { navigation } from '../../data/navigation'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="relative overflow-hidden
        bg-wine-dark border-t border-gold/15"
    >
      <div
        className="max-w-7xl mx-auto
          px-6 lg:px-12"
      >
        {/* Conteúdo principal */}

        <div
          className="grid grid-cols-1
            sm:grid-cols-2 lg:grid-cols-3
            gap-12 py-16"
        >
          {/* Identidade visual */}

          <div>
            <Logo />

            <p
              className="font-serif text-xl
                italic text-gold mt-5"
            >
              {brand.tagline}
            </p>

            <p
              className="text-sm text-cream/60
                leading-relaxed max-w-xs mt-4"
            >
              Estética, autoestima e bem-estar.
              Uma jornada em constante evolução.
            </p>

            {brand.instagram && (
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center
                  justify-center w-10 h-10 mt-6
                  rounded-full border border-gold/30
                  text-gold hover:bg-gold
                  hover:text-wine-dark
                  transition-colors duration-500"
              >
                <FaInstagram size={18} />
              </a>
            )}
          </div>

          {/* Navegação */}

          <div className="lg:justify-self-center">
            <h3
              className="text-xs text-gold
                uppercase tracking-[0.25em]
                mb-6"
            >
              Navegação
            </h3>

            <nav
              aria-label="Navegação do rodapé"
              className="flex flex-col gap-4"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-cream/65
                    hover:text-gold
                    transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Voltar ao topo */}

          <div
            className="flex flex-col
              items-start lg:items-end"
          >
            <a
              href="#home"
              aria-label="Voltar ao topo"
              className="group flex flex-col
                items-center gap-3 text-gold"
            >
              <div
                className="w-14 h-14 rounded-full
                  border border-gold/40
                  flex items-center justify-center
                  group-hover:bg-gold
                  group-hover:text-wine-dark
                  transition-colors duration-500"
              >
                <ArrowUp
                  size={23}
                  strokeWidth={1.3}
                  className="transition-transform
                    duration-500
                    motion-safe:group-hover:-translate-y-1"
                />
              </div>

              <span
                className="text-[10px] uppercase
                  tracking-[0.2em]"
              >
                Voltar ao topo
              </span>
            </a>
          </div>
        </div>

        {/* Direitos autorais */}

        <div
          className="flex flex-col md:flex-row
            items-center justify-between
            gap-4 py-6 border-t border-gold/10"
        >
          <p className="text-xs text-cream/80 text-center">
            © {currentYear} {brand.name} Estética.
            Todos os direitos reservados.
          </p>

          <p
            className="flex flex-wrap items-center
              justify-center gap-1.5
              text-xs text-cream/80"
          >
            Desenvolvido por

            <span className="text-gold">
              Pedro Françozo
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}