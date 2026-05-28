import { contactInfo, authorInfo, book } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1D2B3A 0%, #101820 50%, #1D2B3A 100%)' }}>
      
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-r from-[#E7C77B]/5 via-[#5C7FA3]/5 to-[#E7C77B]/5 blur-3xl"></div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-3 mb-8">
          <span className="text-3xl font-cinzel font-bold text-[#E7C77B] animate-number-flicker">11:11</span>
          <div className="h-[1px] w-6 bg-[#E7C77B]/30"></div>
          <span className="text-[#E7C77B]/60 text-xs tracking-[0.3em] uppercase font-cinzel">Connect</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-cormorant font-bold italic text-[#F5F4EE] mb-6">
          Get the Book
        </h2>
        <p className="text-[#B7B8B3]/60 text-lg mb-12 max-w-md mx-auto font-inter">
          Contact {authorInfo.firstName} to order your copy of "{book.fullTitle}"
        </p>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-10 inline-block shadow-xl border border-[#E7C77B]/20">
          <div className="text-5xl mb-6 font-cinzel font-bold text-[#E7C77B] animate-number-flicker">11:11</div>

          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#E7C77B] to-[#c9a64e] text-[#1D2B3A] font-bold hover:from-[#c9a64e] hover:to-[#E7C77B] transition-all shadow-lg shadow-[#E7C77B]/20 text-lg font-cinzel tracking-wider uppercase"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            {contactInfo.email}
          </a>
        </div>
      </div>
    </section>
  )
}