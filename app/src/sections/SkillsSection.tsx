import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const SKILL_CATEGORIES = [
  {
    title: 'Engineering Software',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    skills: ['EES (Engineering Equation Solver)', 'COMSOL Multiphysics'],
  },
  {
    title: 'General Tools',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    skills: ['Microsoft Office Suite (Word, Excel, PowerPoint)'],
  },
  {
    title: 'Soft Skills',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    skills: ['Team Collaboration', 'Working Under Pressure', 'Adaptability'],
  },
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const iconsRef = useRef<HTMLDivElement[]>([])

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
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' },
        0.2
      )

      // Icons pop in
      tl.fromTo(
        iconsRef.current,
        { scale: 0 },
        { scale: 1, duration: 0.4, stagger: 0.12, ease: 'back.out(1.7)' },
        0.3
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="bg-navy text-ivory py-[clamp(80px,10vh,140px)]"
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionHeader
          label="SKILLS"
          heading="Technical & Professional Capabilities"
          light={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => (
            <div
              key={index}
              ref={(el) => { if (el) cardsRef.current[index] = el }}
              className="bg-navy-light border border-border-dark rounded-md p-8 opacity-0 hover:border-gold hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(26,42,64,0.06)] transition-all duration-300"
            >
              {/* Icon */}
              <div
                ref={(el) => { if (el) iconsRef.current[index] = el }}
                className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center mb-5"
              >
                {category.icon}
              </div>

              <h3 className="font-inter font-medium text-base text-ivory mb-4">
                {category.title}
              </h3>

              <ul className="space-y-2.5">
                {category.skills.map((skill, si) => (
                  <li key={si} className="flex items-start gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-gold mt-2 shrink-0" />
                    <span className="text-[0.9rem] text-ivory/80 leading-relaxed">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
