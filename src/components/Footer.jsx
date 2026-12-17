import { authorInfo, navLinks, book } from "../data";

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-[#0a0f14] text-white">
      <div className="bg-[#060a0e] border-b border-[#E7C77B]/10"></div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-cinzel font-bold text-[#E7C77B]">
                11:11
              </span>
              <p className="text-lg font-cinzel font-bold tracking-wider">
                {authorInfo.name}
              </p>
            </div>
            <p className="text-white/30 text-sm font-inter leading-relaxed">
              Author of "{book.fullTitle}" — A journey into awakening.
            </p>
          </div>

          <div>
            <h4 className="font-cinzel text-xs tracking-[0.2em] uppercase mb-4 text-[#E7C77B]">
              Quick Links
            </h4>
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
            <h4 className="font-cinzel text-xs tracking-[0.2em] uppercase mb-4 text-[#E7C77B]">
              Contact
            </h4>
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
            &copy; {new Date().getFullYear()} {authorInfo.name} | 11:11 The
            Awakening Code
          </p>
        </div>
      </div>
    </footer>
  );
}
