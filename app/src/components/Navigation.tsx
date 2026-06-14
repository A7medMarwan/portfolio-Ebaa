import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

const NAV_LINKS = [
  { label: 'ABOUT', target: '#about' },
  { label: 'EDUCATION', target: '#education' },
  { label: 'EXPERIENCE', target: '#experience' },
  { label: 'SKILLS', target: '#skills' },
  { label: 'EXTRACURRICULARS', target: '#extracurriculars' },
  { label: 'CONTACT', target: '#contact' },
]

interface NavigationProps {
  lenis: React.RefObject<Lenis | null>
}

export default function Navigation({ lenis }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#hero',
      start: 'bottom top+=80',
      onEnter: () => setIsScrolled(true),
      onLeaveBack: () => setIsScrolled(false),
    })
    return () => { trigger.kill() }
  }, [])

  useEffect(() => {
    if (mobileOpen && overlayRef.current && linksRef.current) {
      const links = linksRef.current.querySelectorAll('a')
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )
      gsap.fromTo(links,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', delay: 0.1 }
      )
    }
  }, [mobileOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault()
    setMobileOpen(false)
    if (lenis.current) {
      lenis.current.scrollTo(target, { offset: -80 })
    }
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-border-light'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className={`font-playfair font-semibold text-xl transition-colors duration-300 ${
              isScrolled ? 'text-navy' : 'text-ivory'
            }`}
          >
            ESB
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.target}
                onClick={(e) => handleNavClick(e, link.target)}
                className={`relative font-inter text-sm uppercase tracking-widest transition-colors duration-300 group ${
                  isScrolled ? 'text-navy' : 'text-ivory'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden md:inline-block bg-navy text-ivory px-6 py-2.5 text-xs uppercase tracking-widest font-medium transition-colors duration-300 hover:bg-gold hover:text-navy"
          >
            Get in Touch
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className={`md:hidden flex flex-col gap-1.5 p-2 ${isScrolled ? 'text-navy' : 'text-ivory'}`}
            aria-label="Open menu"
          >
            <span className="block w-6 h-[2px] bg-current" />
            <span className="block w-6 h-[2px] bg-current" />
            <span className="block w-6 h-[2px] bg-current" />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[60] bg-navy flex flex-col items-center justify-center"
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-5 right-6 text-ivory p-2"
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div ref={linksRef} className="flex flex-col items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.target}
                onClick={(e) => handleNavClick(e, link.target)}
                className="font-inter text-lg uppercase tracking-widest text-ivory hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-4 bg-gold text-navy px-8 py-3 text-xs uppercase tracking-widest font-medium"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </>
  )
}
