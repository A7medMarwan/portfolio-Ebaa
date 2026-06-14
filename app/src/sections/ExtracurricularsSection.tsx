import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const INTERNSHIPS = [
  {
    org: 'Elghanim International',
    year: '2018',
    desc: 'Hands-on industrial engineering internship gaining practical experience in manufacturing processes and mechanical systems.',
  },
  {
    org: 'Toyota Al-Sayer',
    year: '2021',
    desc: 'Automotive engineering internship focused on vehicle systems, maintenance protocols, and quality assurance processes.',
  },
]

const PART_TIME = [
  {
    org: 'Winter Wonderland Kuwait',
    year: '2022 & 2026',
    desc: 'Event operations and facilities management role during Kuwait\'s premier winter entertainment season.',
  },
  {
    org: 'Loyac Community Services',
    year: '2023',
    desc: 'Community engagement and youth development program coordination.',
  },
]

const VOLUNTEERING = [
  { name: 'Kuwait Red Crescent Society', year: '2025' },
  { name: 'Civil Defense', year: '2026' },
  { name: 'Suffix' },
  { name: 'Zajel' },
  { name: 'Public Authority for Sport in Kuwait' },
  { name: 'Loyac' },
]

const COURSES = [
  { name: 'Introduction to Project Management (PMP)', year: '2023' },
  { name: 'Contract Basics Course', year: '2024' },
  { name: 'Role of Institutions Governance', year: '2024' },
  { name: 'Renewable Energy and Sustainability', year: '2025' },
]

export default function ExtracurricularsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const courseItemsRef = useRef<HTMLDivElement[]>([])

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

      // Cards stagger in
      tl.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        0.2
      )

      // Course items stagger in
      tl.fromTo(
        courseItemsRef.current,
        { opacity: 0, x: -15 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
        0.3
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="extracurriculars"
      ref={sectionRef}
      className="bg-ivory py-[clamp(80px,10vh,140px)]"
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionHeader
          label="EXTRACURRICULARS"
          heading="Internships, Volunteering & Continuous Learning"
          light={true}
        />

        {/* Internships Card */}
        <div
          ref={(el) => { if (el) cardsRef.current[0] = el }}
          className="bg-warm-white border border-border-light rounded-md p-7 md:p-8 mb-6 opacity-0 hover:border-gold hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(26,42,64,0.06)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 border-b border-border-light pb-3 mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
            <h3 className="font-inter font-medium text-base text-navy">Internships</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INTERNSHIPS.map((item, i) => (
              <div key={i}>
                <h4 className="font-inter font-medium text-[0.95rem] text-navy mb-1">
                  {item.org}
                </h4>
                <p className="font-mono text-sm text-muted mb-2">{item.year}</p>
                <p className="text-[0.85rem] text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part-Time Work Card */}
        <div
          ref={(el) => { if (el) cardsRef.current[1] = el }}
          className="bg-warm-white border border-border-light rounded-md p-7 md:p-8 mb-6 opacity-0 hover:border-gold hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(26,42,64,0.06)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 border-b border-border-light pb-3 mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <h3 className="font-inter font-medium text-base text-navy">Part-Time Work</h3>
          </div>
          <div className="space-y-5">
            {PART_TIME.map((item, i) => (
              <div key={i}>
                <h4 className="font-inter font-medium text-[0.95rem] text-navy mb-1">
                  {item.org}
                </h4>
                <p className="font-mono text-sm text-muted mb-2">{item.year}</p>
                <p className="text-[0.85rem] text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Volunteering Card */}
        <div
          ref={(el) => { if (el) cardsRef.current[2] = el }}
          className="bg-warm-white border border-border-light rounded-md p-7 md:p-8 mb-6 opacity-0 hover:border-gold hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(26,42,64,0.06)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 border-b border-border-light pb-3 mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <h3 className="font-inter font-medium text-base text-navy">Volunteering</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {VOLUNTEERING.map((item, i) => (
              <div
                key={i}
                className="bg-ivory border border-border-light rounded px-4 py-3 inline-flex items-center gap-2"
              >
                <span className="w-4 h-4 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                </span>
                <div>
                  <span className="text-[0.85rem] text-navy">{item.name}</span>
                  {item.year && (
                    <span className="font-mono text-[0.75rem] text-muted ml-2">{item.year}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Courses Card */}
        <div
          ref={(el) => { if (el) cardsRef.current[3] = el }}
          className="bg-warm-white border border-border-light rounded-md p-7 md:p-8 mb-6 opacity-0 hover:border-gold hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(26,42,64,0.06)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 border-b border-border-light pb-3 mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <h3 className="font-inter font-medium text-base text-navy">Key Courses</h3>
          </div>
          <div className="space-y-0">
            {COURSES.map((course, i) => (
              <div
                key={i}
                ref={(el) => { if (el) courseItemsRef.current[i] = el }}
                className="py-3.5 pl-5 border-l-2 border-gold mb-3 last:mb-0 opacity-0"
              >
                <h4 className="font-inter font-medium text-[0.95rem] text-navy">
                  {course.name}
                </h4>
                <p className="font-mono text-sm text-gold mt-1">{course.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Memberships Card */}
        <div
          ref={(el) => { if (el) cardsRef.current[4] = el }}
          className="bg-warm-white border border-border-light rounded-md p-7 md:p-8 opacity-0 hover:border-gold hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(26,42,64,0.06)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 border-b border-border-light pb-3 mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="7" />
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
            <h3 className="font-inter font-medium text-base text-navy">Memberships</h3>
          </div>
          <div>
            <h4 className="font-inter font-medium text-[0.95rem] text-navy mb-1">
              ASHRAE Member (American Society of Heating, Refrigerating and Air-Conditioning Engineers)
            </h4>
            <p className="font-mono text-sm text-gold mb-2">2015 — 2017</p>
            <p className="text-[0.85rem] text-muted leading-relaxed">
              Active member of the leading professional society in heating, ventilation, air conditioning, and refrigeration.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
