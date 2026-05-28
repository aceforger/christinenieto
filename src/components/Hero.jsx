import { authorInfo, book } from '../data'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden"
  style={{ background: 'linear-gradient(180deg, #1D2B3A 0%, #5C7FA3 30%, #B7B8B3 55%, #E8E6DF 70%, #F5F4EE 85%, #F5F4EE 100%)' }}>
  
  {/* Dark side glow - top */}
  <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#1D2B3A]/40 via-[#5C7FA3]/20 to-transparent"></div>
  
  {/* Light rays from top center */}
  <div className="absolute top-0 left-0 w-full h-full opacity-15 animate-light-rays"
    style={{
      background: 'conic-gradient(from 200deg, #E7C77B 0deg, transparent 30deg, #E7C77B 60deg, transparent 90deg, #E7C77B 120deg, transparent 150deg, #E7C77B 180deg)',
      transformOrigin: 'top center'
    }}>
  </div>

  {/* Golden particles */}
  <div className="absolute inset-0 overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className="absolute w-1 h-1 bg-[#E7C77B] rounded-full animate-particle"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 60}%`,
          animationDelay: `${Math.random() * 8}s`,
          opacity: Math.random() * 0.6 + 0.2
        }}
      ></div>
    ))}
  </div>

  {/* Light side glow - bottom */}
  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#F5F4EE]/60 via-[#E8E6DF]/30 to-transparent"></div>

  {/* Pillar lines */}
  <div className="absolute inset-0 opacity-[0.03]">
    <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-[#E7C77B]"></div>
    <div className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-[#5C7FA3]"></div>
    <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#B7B8B3]"></div>
  </div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
    <div className="grid md:grid-cols-2 gap-16 items-center">
      {/* Text Content */}
      <div className="text-center md:text-left">
        <div className="inline-flex items-center gap-3 mb-8 bg-white/20 backdrop-blur-sm rounded-full px-5 py-2 shadow-lg border border-white/30">
          <span className="text-2xl font-cinzel font-bold text-[#E7C77B] animate-number-flicker drop-shadow-[0_0_10px_rgba(231,199,123,0.5)]">11:11</span>
          <div className="h-[1px] w-6 bg-[#E7C77B]/50"></div>
          <span className="text-[#F5F4EE] text-xs tracking-[0.3em] uppercase font-cinzel font-bold">Awakening</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-cormorant font-bold text-[#F5F4EE] mb-6 leading-tight italic drop-shadow-lg">
          {book.title}
        </h1>

        <p className="text-xl md:text-2xl text-[#E7C77B] mb-4 font-cormorant italic font-semibold drop-shadow-md">
          {book.subtitle}
        </p>

        <div className="w-24 h-[2px] bg-gradient-to-r from-[#E7C77B] to-[#c9a64e] rounded-full mb-8 mx-auto md:mx-0"></div>

        <p className="text-[black]/80 text-lg mb-4 font-cormorant italic">
          by {authorInfo.name}
        </p>

        <p className="text-[black]/90 leading-relaxed max-w-lg mb-10 font-inter text-base bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          "{book.tagline}"
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a
            href="#book"
            onClick={(e) => handleScroll(e, '#book')}
            className="px-8 py-4 bg-gradient-to-r from-[#E7C77B] to-[#c9a64e] text-[#1D2B3A] font-bold hover:from-[#c9a64e] hover:to-[#E7C77B] transition-all shadow-lg shadow-[#E7C77B]/40 font-cinzel text-sm tracking-wider uppercase text-center rounded-lg"
          >
            Discover the Code
          </a>
          <a
            href="#about"
            onClick={(e) => handleScroll(e, '#about')}
            className="px-8 py-4 border-2 border-[#F5F4EE]/50 text-[#0c0c0c] font-semibold hover:bg-white/10 hover:border-[#F5F4EE] transition-all font-cinzel text-sm tracking-wider uppercase text-center rounded-lg backdrop-blur-sm"
          >
            About the Author
          </a>
        </div>
      </div>

      {/* Book Cover */}
      <div className="relative mx-auto">
        <div className="relative animate-gold-pulse">
          <div className="absolute -inset-8 bg-gradient-to-br from-[#E7C77B]/30 via-[#F5F4EE]/20 to-[#5C7FA3]/20 rounded-full blur-3xl"></div>
          
          <div className="relative bg-white/15 backdrop-blur-sm shadow-2xl rounded-2xl border-2 border-[#E7C77B]/30 overflow-hidden inline-block">
            <img
              src="/images/code.jpg"
              alt={book.fullTitle}
              className="max-w-[260px] md:max-w-[300px] h-auto object-contain"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'p-12')
                e.target.parentElement.innerHTML = `
                  <div class="text-center">
                    <div class="text-7xl mb-6 font-cinzel font-bold text-[#E7C77B] animate-number-flicker drop-shadow-[0_0_20px_rgba(231,199,123,0.5)]">11:11</div>
                    <p class="text-xl font-cormorant font-bold italic text-[#F5F4EE]">${book.title}</p>
                    <p class="text-[#E7C77B] text-sm mt-2 font-cormorant">Cover coming soon</p>
                  </div>
                `
              }}
            />
          </div>
        </div>

        <div className="absolute -top-4 -right-4 w-14 h-14 bg-[#1D2B3A] border-2 border-[#E7C77B] rounded-xl flex items-center justify-center shadow-xl">
          <span className="text-[#E7C77B] font-cinzel font-bold text-xs">11:11</span>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}