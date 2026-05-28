import { authorInfo, navLinks, book } from '../data'

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-[#0a0f14] text-white">
      <div className="bg-[#060a0e] border-b border-[#E7C77B]/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-cinzel font-bold tracking-wider mb-1">Ready to Publish?</h3>
              <p className="text-white/30 text-sm font-inter">Access the go-live portal for your book</p>
            </div>
            <a
              href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#E7C77B] via-[#E7C77B] to-[#c9a64e] text-[#1D2B3A] font-bold text-sm hover:from-[#c9a64e] hover:via-[#E7C77B] hover:to-[#E7C77B] transition-all shadow-lg overflow-hidden font-cinzel tracking-wider uppercase"
            >
              <span className="relative z-10 flex items-center gap-2">
                🚀 Launch & Go-Live Portal
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-cinzel font-bold text-[#E7C77B]">11:11</span>
              <p className="text-lg font-cinzel font-bold tracking-wider">{authorInfo.name}</p>
            </div>
            <p className="text-white/30 text-sm font-inter leading-relaxed">
              Author of "{book.fullTitle}" — A journey into awakening.
            </p>
          </div>

          <div>
            <h4 className="font-cinzel text-xs tracking-[0.2em] uppercase mb-4 text-[#E7C77B]">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-white/30 hover:text-[#E7C77B] transition-colors text-sm font-inter"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cinzel text-xs tracking-[0.2em] uppercase mb-4 text-[#E7C77B]">Contact</h4>
            <a
              href={`mailto:${authorInfo.email}`}
              className="text-white/30 hover:text-[#E7C77B] transition-colors text-sm font-inter"
            >
              {authorInfo.email}
            </a>
            <p className="text-white/10 text-xs mt-6 font-cormorant italic border-l border-[#E7C77B]/20 pl-3">
              "The universe speaks in numbers"
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 text-center">
          <p className="text-white/10 text-xs font-inter">
            &copy; {new Date().getFullYear()} {authorInfo.name} | 11:11 The Awakening Code
          </p>
        </div>
      </div>
    </footer>
  )
}