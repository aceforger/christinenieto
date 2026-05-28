import { authorInfo } from '../data'

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1D2B3A 0%, #101820 50%, #1D2B3A 100%)' }}>
      
      {/* Golden glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#E7C77B] rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#5C7FA3] rounded-full opacity-5 blur-3xl"></div>

      {/* Pillar lines */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute left-1/3 top-0 bottom-0 w-[1px] bg-[#E7C77B]"></div>
        <div className="absolute right-1/3 top-0 bottom-0 w-[1px] bg-[#B7B8B3]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="text-3xl font-cinzel font-bold text-[#E7C77B] animate-number-flicker">11:11</span>
            <div className="h-[1px] w-6 bg-[#E7C77B]/30"></div>
            <span className="text-[#E7C77B]/60 text-xs tracking-[0.3em] uppercase font-cinzel">The Author</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-cormorant font-bold italic text-[#F5F4EE] mb-4">
            {authorInfo.name}
          </h2>
          <p className="text-[#B7B8B3]/60 text-lg font-cormorant max-w-xl mx-auto">
            A journey from tragedy to awakening
          </p>
          <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#E7C77B] to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          {/* Author placeholder */}
          <div className="relative max-w-[280px] mx-auto">
            <div className="aspect-square bg-gradient-to-br from-[#E7C77B]/10 to-[#5C7FA3]/10 rounded-2xl overflow-hidden border border-[#E7C77B]/20 shadow-xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-7xl mb-4 font-cinzel font-bold text-[#E7C77B] animate-number-flicker">11:11</div>
                <p className="text-[#F5F4EE] font-cormorant font-bold text-xl italic">{authorInfo.name}</p>
                <p className="text-[#E7C77B]/60 text-sm font-cinzel tracking-wider mt-2">Author & Seeker</p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-8">
            <p className="text-[#F5F4EE]/70 text-lg leading-relaxed font-inter">
              {authorInfo.bio}
            </p>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-[#E7C77B]/20">
              <p className="text-[#E7C77B] text-sm font-cinzel tracking-wider uppercase mb-3">✦ Philosophy</p>
              <p className="text-[#F5F4EE]/60 font-cormorant italic text-lg leading-relaxed">
                "{authorInfo.philosophy}"
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="px-4 py-2 bg-white/5 backdrop-blur-sm text-[#E7C77B] text-sm font-cinzel tracking-wider border border-[#E7C77B]/20 rounded-full">
                  {role}
                </span>
              ))}
            </div>

            <a
              href={`mailto:${authorInfo.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#E7C77B] to-[#c9a64e] text-[#1D2B3A] font-bold hover:from-[#c9a64e] hover:to-[#E7C77B] transition-all shadow-lg shadow-[#E7C77B]/20 font-cinzel text-sm tracking-wider uppercase"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}