import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const RESPONSIBILITIES = [
  {
    title: 'Maintenance Supervision — Fire Fighting & Fire Alarm Systems',
    description:
      'Supervising maintenance engineer contract for fire fighting and fire alarm systems across NCCAL facilities. Ensuring compliance with safety standards, coordinating with contractors, conducting inspections, and overseeing system upgrades and repairs to maintain optimal safety infrastructure.',
  },
  {
    title: 'Engineering Supervision — Fire Force Licensing',
    description:
      'Supervising engineer for the terms of reference contract for fire force licenses. Managing the documentation, compliance verification, and liaison with Kuwait Fire Force authorities to secure and renew operational licenses for cultural facilities.',
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<HTMLDivElement[]>([])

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

      // Timeline line draws down
      tl.fromTo(lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 0.8, ease: 'power2.out', transformOrigin: 'top' },
        0.2
      )

      // Timeline items stagger in
      tl.fromTo(
        itemsRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out' },
        0.3
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="bg-ivory py-[clamp(80px,10vh,140px)]"
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionHeader
          label="EXPERIENCE"
          heading="Professional Journey"
          light={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-[35%_65%] gap-12 md:gap-16">
          {/* Left — Role Summary */}
          <div>
            <h3 className="font-inter font-medium text-lg text-navy mb-2">
              Mechanical Engineer
            </h3>
            <p className="text-[1.05rem] text-navy-light mb-3">
              National Council for Culture, Arts and Literature (NCCAL)
            </p>
            <p className="font-mono text-sm text-gold mb-4">
              April 2022 — Present
            </p>
            <span className="inline-block bg-gold/10 text-gold px-3 py-1 rounded-full text-xs uppercase tracking-widest font-medium">
              3+ Years
            </span>
          </div>

          {/* Right — Responsibilities Timeline */}
          <div ref={timelineRef} className="relative pl-6">
            {/* Vertical gold line */}
            <div
              ref={lineRef}
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-gold"
              style={{ transformOrigin: 'top', transform: 'scaleY(0)' }}
            />

            {RESPONSIBILITIES.map((resp, index) => (
              <div
                key={index}
                ref={(el) => { if (el) itemsRef.current[index] = el }}
                className="relative mb-8 last:mb-0 pl-6 opacity-0"
              >
                {/* Dot */}
                <div className="absolute left-0 top-1.5 -translate-x-[5px] w-2.5 h-2.5 rounded-full bg-gold border-2 border-ivory" />

                <h4 className="font-inter font-medium text-base text-navy mb-2">
                  {resp.title}
                </h4>
                <p className="text-navy-light text-base leading-relaxed">
                  {resp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
