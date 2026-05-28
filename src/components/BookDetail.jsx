import { book } from '../data'

export default function BookDetail() {
  return (
    <section id="book" className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #101820 0%, #1D2B3A 50%, #101820 100%)' }}>
      
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-r from-[#E7C77B]/5 via-[#5C7FA3]/5 to-[#E7C77B]/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="text-3xl font-cinzel font-bold text-[#E7C77B] animate-number-flicker">11:11</span>
            <div className="h-[1px] w-6 bg-[#E7C77B]/30"></div>
            <span className="text-[#E7C77B]/60 text-xs tracking-[0.3em] uppercase font-cinzel">The Code</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-cormorant font-bold italic text-[#F5F4EE] mb-4">
            {book.title}
          </h2>
          <p className="text-xl text-[#5C7FA3] font-cormorant italic">{book.subtitle}</p>
          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#E7C77B] to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          <div className="relative mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl shadow-xl border border-[#E7C77B]/20 overflow-hidden inline-block">
              <img
                src={book.coverImage}
                alt={book.fullTitle}
                className="max-w-[260px] md:max-w-[300px] h-auto object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'p-12')
                  e.target.parentElement.innerHTML = `
                    <div class="text-center">
                      <div class="text-7xl mb-6 font-cinzel font-bold text-[#E7C77B] animate-number-flicker">11:11</div>
                      <p class="text-xl font-cormorant font-bold italic text-[#F5F4EE]">${book.title}</p>
                    </div>
                  `
                }}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              {book.themes.map((theme, i) => (
                <span key={i} className="px-3 py-1.5 bg-[#E7C77B]/10 text-[#E7C77B] text-xs font-cinzel tracking-wider rounded-full border border-[#E7C77B]/20">
                  {theme}
                </span>
              ))}
            </div>

            <p className="text-[#F5F4EE]/70 leading-relaxed text-lg font-inter">{book.description}</p>
            <p className="text-[#F5F4EE]/60 leading-relaxed font-inter">{book.description2}</p>
            <p className="text-[#F5F4EE]/50 leading-relaxed font-inter italic border-l-2 border-[#E7C77B]/30 pl-4">{book.description3}</p>

            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="bg-white/5 border border-[#E7C77B]/10 p-3 rounded-lg">
                <p className="text-[#E7C77B] text-lg">🔢</p>
                <p className="text-[#B7B8B3]/40 text-[10px] font-cinzel uppercase mt-1">Numbers</p>
              </div>
              <div className="bg-white/5 border border-[#5C7FA3]/10 p-3 rounded-lg">
                <p className="text-[#5C7FA3] text-lg">🌌</p>
                <p className="text-[#B7B8B3]/40 text-[10px] font-cinzel uppercase mt-1">Cosmos</p>
              </div>
              <div className="bg-white/5 border border-[#6F8B5E]/10 p-3 rounded-lg">
                <p className="text-[#6F8B5E] text-lg">🌿</p>
                <p className="text-[#B7B8B3]/40 text-[10px] font-cinzel uppercase mt-1">Growth</p>
              </div>
              <div className="bg-white/5 border border-[#E7C77B]/10 p-3 rounded-lg">
                <p className="text-[#E7C77B] text-lg">✨</p>
                <p className="text-[#B7B8B3]/40 text-[10px] font-cinzel uppercase mt-1">Awakening</p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#E7C77B] to-[#c9a64e] text-[#1D2B3A] font-bold hover:from-[#c9a64e] hover:to-[#E7C77B] transition-all shadow-lg shadow-[#E7C77B]/20 font-cinzel text-sm tracking-wider uppercase"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              Order This Book
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}