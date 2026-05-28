import { useState, useEffect } from 'react'
import { navLinks, authorInfo } from '../data'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      const sections = navLinks.map(link => link.href.replace('#', ''))
      const scrollPosition = window.scrollY + 100
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      setIsMobileMenuOpen(false)
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${
      isScrolled 
        ? 'bg-[#101820]/95 backdrop-blur-xl border-b border-[#E7C77B]/20 shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="text-2xl font-cinzel font-bold text-[#E7C77B] animate-number-flicker">11:11</div>
            </div>
            <span className="font-cinzel text-sm font-bold tracking-[0.3em] text-white/80 uppercase">
              {authorInfo.firstName}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-500 font-cinzel ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#E7C77B]'
                    : 'text-white/50 hover:text-white/80'
                }`}
              >
                {link.name}
                {activeSection === link.href.replace('#', '') && (
                  <div className="h-[1px] bg-gradient-to-r from-transparent via-[#E7C77B] to-transparent mt-1"></div>
                )}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="ml-6 px-6 py-2.5 border border-[#E7C77B]/40 text-[#E7C77B] text-xs tracking-[0.2em] uppercase hover:bg-[#E7C77B]/10 hover:border-[#E7C77B] transition-all duration-500 font-cinzel font-bold"
            >
              Get the Book
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white/70 hover:text-[#E7C77B] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-[#101820]/98 backdrop-blur-xl border border-[#E7C77B]/20 rounded-xl mt-2 p-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-3 text-xs tracking-[0.2em] uppercase transition-colors rounded-lg font-cinzel ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#E7C77B] bg-[#E7C77B]/10'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="block mt-3 px-4 py-3 border border-[#E7C77B]/40 text-[#E7C77B] text-center text-xs tracking-[0.2em] uppercase hover:bg-[#E7C77B]/10 transition-all rounded-lg font-cinzel font-bold"
            >
              Get the Book
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}