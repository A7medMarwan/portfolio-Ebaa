import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const FULL_NAME = 'EBAA SALAH BUTTI'
const TYPING_SPEED = 100

export default function HeroSection() {
  const [displayText, setDisplayText] = useState('')
  const [hasTyped, setHasTyped] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Self-typing effect
  useEffect(() => {
    let charIndex = 0
    intervalRef.current = setInterval(() => {
      if (charIndex < FULL_NAME.length) {
        setDisplayText(FULL_NAME.slice(0, charIndex + 1))
        charIndex++
      } else {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setTimeout(() => setHasTyped(true), 200)
      }
    }, TYPING_SPEED)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  // Post-typing entrance animations
  useEffect(() => {
    if (!hasTyped) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo(headlineRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      )
      .fromTo(scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      )
    }, heroRef)

    return () => ctx.revert()
  }, [hasTyped])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy"
    >
      {/* Engineering Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(201,168,76,0.06) 49px, rgba(201,168,76,0.06) 50px),
            repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(201,168,76,0.06) 49px, rgba(201,168,76,0.06) 50px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(26,42,64,0.4) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-[800px] px-6">
        {/* Name with typing effect */}
        <h1 className="font-playfair text-[clamp(3rem,8vw,6rem)] text-ivory leading-none mb-6">
          {displayText}
          <span className="text-gold animate-blink">|</span>
        </h1>

        {/* Headline + Location */}
        <div ref={headlineRef} className="opacity-0">
          <p className="font-inter font-medium text-[1.15rem] uppercase tracking-[0.15em] text-gold mb-3">
            Mechanical Engineer
          </p>
          <p className="font-mono text-[0.85rem] text-muted">
            Kuwait — Al Jahra / Naseem
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 hidden md:block"
      >
        <div className="relative w-[1px] h-10 bg-gold/40 mx-auto">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold animate-scrollPulse" />
        </div>
      </div>
    </section>
  )
}
