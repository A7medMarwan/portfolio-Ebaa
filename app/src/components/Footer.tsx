const NAV_LINKS = [
  { label: 'About', target: '#about' },
  { label: 'Education', target: '#education' },
  { label: 'Experience', target: '#experience' },
  { label: 'Skills', target: '#skills' },
  { label: 'Extracurriculars', target: '#extracurriculars' },
  { label: 'Contact', target: '#contact' },
]

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault()
    const el = document.querySelector(target)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-navy text-ivory">
      <div className="max-w-[1100px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Left — Name + Tagline */}
          <div>
            <h3 className="font-inter font-medium text-base text-ivory mb-2">
              Ebaa Salah Butti
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Mechanical Engineer — Kuwait
            </p>
          </div>

          {/* Center — Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold mb-4 font-medium">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.target}
                  onClick={(e) => handleNavClick(e, link.target)}
                  className="text-sm text-muted hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold mb-4 font-medium">
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href="mailto:ebaabutti@gmail.com" className="font-mono text-sm text-ivory hover:text-gold transition-colors duration-300">
                  ebaabutti@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:99978613" className="font-mono text-sm text-ivory hover:text-gold transition-colors duration-300">
                  99978613
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-dark mt-10 pt-5 text-center">
          <p className="text-xs uppercase tracking-widest text-muted">
            &copy; 2026 Ebaa Salah Butti. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
