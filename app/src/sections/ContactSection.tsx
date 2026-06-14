import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader'

gsap.registerPlugin(ScrollTrigger)

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [formState, setFormState] = useState<FormState>('idle')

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

      // Left column items slide in
      if (leftRef.current) {
        const items = leftRef.current.querySelectorAll('.contact-item')
        tl.fromTo(
          items,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
          0.2
        )
      }

      // Form slides in
      tl.fromTo(
        formRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' },
        0.3
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormState('submitting')

    const form = e.currentTarget
    const formData = new FormData(form)
    const data = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('https://formspree.io/f/xnnprkyy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setFormState('success')
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  const inputClasses = "w-full bg-navy border border-border-dark text-ivory px-4 py-3 font-inter text-base rounded-sm placeholder:text-ivory/30 focus:border-gold focus:outline-none focus:shadow-[0_0_0_2px_rgba(201,168,76,0.2)] transition-all duration-200"
  const labelClasses = "block text-xs uppercase tracking-[0.1em] text-gold font-medium mb-2"

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-navy text-ivory py-[clamp(80px,10vh,140px)]"
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <SectionHeader
          label="CONTACT"
          heading="Let's Connect"
          light={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-[45%_55%] gap-12 md:gap-16">
          {/* Left — Contact Info */}
          <div ref={leftRef}>
            <p className="contact-item text-base leading-relaxed text-ivory/70 opacity-0">
              Whether you're interested in discussing engineering opportunities, academic collaborations, or professional networking, I'd love to hear from you.
            </p>

            <div className="mt-8 space-y-7">
              <div className="contact-item opacity-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span className="text-xs uppercase tracking-[0.1em] text-gold font-medium">
                    Email
                  </span>
                </div>
                <a href="mailto:ebaabutti@gmail.com" className="font-mono text-base text-ivory hover:text-gold transition-colors duration-300">
                  ebaabutti@gmail.com
                </a>
              </div>

              <div className="contact-item opacity-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span className="text-xs uppercase tracking-[0.1em] text-gold font-medium">
                    Phone
                  </span>
                </div>
                <a href="tel:99978613" className="font-mono text-base text-ivory hover:text-gold transition-colors duration-300">
                  99978613
                </a>
              </div>
            </div>

            <div className="contact-item mt-8 pt-6 border-t border-border-dark opacity-0">
              <p className="text-[0.9rem] text-muted leading-relaxed">
                Available for professional networking and collaboration opportunities in Kuwait and the Gulf region.
              </p>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="bg-navy-light border border-border-dark rounded-md p-8 md:p-10">
            {formState === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <p className="text-gold text-base leading-relaxed">
                  Thank you! Your message has been sent. I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 opacity-0">
                <div>
                  <label htmlFor="name" className={labelClasses}>Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    required
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClasses}>Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className={labelClasses}>Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="What is this regarding?"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="message" className={labelClasses}>Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Your message..."
                    required
                    className={`${inputClasses} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full bg-gold text-navy py-3.5 px-8 text-xs uppercase tracking-[0.1em] font-medium rounded-sm hover:bg-gold-soft hover:-translate-y-px active:translate-y-0 transition-all duration-200 disabled:opacity-70 disabled:cursor-wait mt-2"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                {formState === 'error' && (
                  <p className="text-sm text-red-400 mt-3">
                    Something went wrong. Please try again or contact me directly via email.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
