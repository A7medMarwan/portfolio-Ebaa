import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SectionHeaderProps {
  label: string
  heading: string
  light?: boolean
}

export default function SectionHeader({ label, heading, light = true }: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })

      tl.fromTo(labelRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      )
      .fromTo(headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      )
      .fromTo(lineRef.current,
        { width: 0 },
        { width: 80, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="mb-10 md:mb-14">
      <span
        ref={labelRef}
        className="block text-xs uppercase tracking-[0.1em] text-gold font-medium mb-3 opacity-0"
      >
        {label}
      </span>
      <h2
        ref={headingRef}
        className={`font-playfair text-[clamp(1.8rem,4vw,2.8rem)] leading-tight opacity-0 ${
          light ? 'text-navy' : 'text-ivory'
        }`}
      >
        {heading}
      </h2>
      <div
        ref={lineRef}
        className="h-[2px] bg-gold mt-4"
        style={{ width: 0 }}
      />
    </div>
  )
}
