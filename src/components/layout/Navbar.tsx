import { useEffect, useState, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'

import Logo from '../ui/Logo'
import { brand } from '../../data/brand'
import { navigation } from '../../data/navigation'

import { useGSAP } from '../../animations/gsap'
import { animateNavbar } from '../../animations/navbar'

export default function Navbar() {
  const navbarRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!navbarRef.current) return

    return animateNavbar(navbarRef.current)
  }, { scope: navbarRef })

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header ref={navbarRef}
      className={`fixed top-0 left-0 right-0 z-50
        transition-[background-color,border-color,backdrop-filter]
        duration-500
        ${
          isScrolled || isMenuOpen
            ? 'bg-wine-dark/90 backdrop-blur-xl border-b border-gold/15'
            : 'bg-transparent border-b border-transparent'
        }`}
    >
      <nav
        aria-label="Navegação principal"
        className="max-w-7xl mx-auto px-6 lg:px-12
          h-24 flex items-center justify-between"
      >
        <Logo />

        {/* Navegação desktop */}
        <div className="hidden lg:flex items-center gap-9">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm
                text-cream/80 hover:text-gold
                transition-colors duration-300"
            >
              {item.label}

              <span
                className="absolute left-0 -bottom-2
                  h-px w-0 bg-gold
                  transition-all duration-300
                  group-hover:w-full"
              />
            </a>
          ))}
        </div>

        {/* Instagram */}
        <div className="hidden lg:flex items-center">
          {brand.instagram && (
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gold hover:text-ivory
                transition-colors duration-300"
            >
              <FaInstagram size={21} strokeWidth={1.5} />
            </a>
          )}
        </div>

        {/* Botão mobile */}
        <button
          type="button"
          aria-label={
            isMenuOpen ? 'Fechar menu' : 'Abrir menu'
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-gold p-2
            cursor-pointer"
        >
          {isMenuOpen ? (
            <X size={26} strokeWidth={1.5} />
          ) : (
            <Menu size={26} strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {/* Navegação mobile */}
      <div
        id="mobile-menu"
        inert={!isMenuOpen}
        className={`lg:hidden grid
          transition-[grid-template-rows,opacity]
          duration-500
          ${
            isMenuOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-7
            px-8 py-8 border-t border-gold/10">

            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-serif text-2xl
                  text-cream hover:text-gold
                  transition-colors"
              >
                {item.label}
              </a>
            ))}

            {brand.instagram && (
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3
                  text-gold text-sm"
              >
                <FaInstagram size={19} />
                Instagram
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}