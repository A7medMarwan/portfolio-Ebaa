import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })

      tl.fromTo(bodyRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      )
      .fromTo(cardRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-ivory py-[clamp(80px,10vh,140px)]"
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[55%_45%] gap-12 md:gap-16">
          {/* Left column */}
          <div>
            <SectionHeader
              label="ABOUT"
              heading="Driven by Engineering, Focused on Growth"
              light={true}
            />
            <p
              ref={bodyRef}
              className="text-navy-light leading-[1.75] text-base opacity-0"
            >
              Mechanical engineer seeking to join Arabian Gulf University for MPA Master degree. A results-driven professional with hands-on experience in maintenance supervision, contract management, and fire safety systems, combining technical engineering expertise with a growing foundation in project management and institutional governance.
            </p>
          </div>

          {/* Right column — Graduate Study Card */}
          <div className="flex items-start md:items-center">
            <div
              ref={cardRef}
              className="bg-warm-white border border-border-light rounded-md p-8 border-l-[3px] border-l-gold w-full opacity-0"
            >
              {/* Graduation cap icon */}
              <div className="mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 1.66 2.24 3 5 3s5-1.34 5-3v-5" />
                </svg>
              </div>
              <span className="block text-xs uppercase tracking-[0.1em] text-gold font-medium mb-2">
                GRADUATE STUDY APPLICATION
              </span>
              <h3 className="font-inter font-medium text-lg text-navy mb-1">
                Master's in Public Administration
              </h3>
              <p className="text-navy-light text-base mb-3">
                Arabian Gulf University
              </p>
              <p className="text-muted text-[0.9rem] leading-relaxed">
                Applying for Master's Degree in Business Administration at Arabian Gulf University, with a commitment to bridging engineering expertise with public sector leadership and administrative excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
