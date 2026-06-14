import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null)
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

      tl.fromTo(cardRef.current,
        { opacity: 0, y: 40, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power2.out', delay: 0.2 }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="education"
      ref={sectionRef}
      className="bg-navy text-ivory py-[clamp(80px,10vh,140px)]"
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="max-w-[700px] mx-auto">
          <SectionHeader
            label="EDUCATION"
            heading="Academic Foundation"
            light={false}
          />

          <div
            ref={cardRef}
            className="bg-navy-light border border-border-dark rounded-md p-10 opacity-0"
          >
            <h3 className="font-inter font-medium text-lg text-ivory mb-2">
              Bachelor's Degree in Mechanical Engineering
            </h3>
            <p className="text-base text-gold mb-1">
              Kuwait University
            </p>
            <p className="font-mono text-sm text-muted mb-6">
              Class of 2021
            </p>

            <div className="border-t border-border-dark pt-6">
              <p className="text-[0.95rem] leading-relaxed text-ivory/70">
                Completed comprehensive mechanical engineering curriculum with focus on thermodynamics, fluid mechanics, materials science, and engineering design. Developed strong analytical and problem-solving capabilities through rigorous academic training and practical laboratory work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
