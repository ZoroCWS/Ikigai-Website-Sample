import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Footer() {
  const sectionRef = useRef(null)
  const waveRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (waveRef.current) {
        gsap.fromTo(waveRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            }
          }
        )
      }

      if (contentRef.current) {
        gsap.fromTo(contentRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 90%',
            }
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={sectionRef} className="relative overflow-hidden">
      <div ref={waveRef} className="relative h-32 overflow-hidden">
        <svg viewBox="0 0 1440 120" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,60 1440,60 L1440,120 L0,120 Z"
            className="fill-current opacity-5 dark:opacity-10"
          />
          <path
            d="M0,80 C360,40 720,100 1080,60 C1260,40 1380,80 1440,80 L1440,120 L0,120 Z"
            className="fill-current opacity-10 dark:opacity-15"
          />
        </svg>
      </div>

      <div ref={contentRef} className="relative z-10 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="font-mincho text-4xl md:text-5xl font-bold text-gradient block mb-4">
              生きがい
            </span>
            <p className="text-lg opacity-60 max-w-xl mx-auto">
              "The happiness of always being busy." — Find your reason for being.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a href="#what-is-ikigai" className="link-underline text-sm opacity-60 hover:opacity-100 transition-opacity">Ikigai</a>
            <a href="#venn-diagram" className="link-underline text-sm opacity-60 hover:opacity-100 transition-opacity">Diagram</a>
            <a href="#ten-rules" className="link-underline text-sm opacity-60 hover:opacity-100 transition-opacity">10 Rules</a>
            <a href="#flow-state" className="link-underline text-sm opacity-60 hover:opacity-100 transition-opacity">Flow</a>
            <a href="#wabi-sabi" className="link-underline text-sm opacity-60 hover:opacity-100 transition-opacity">Wabi-Sabi</a>
            <a href="#community" className="link-underline text-sm opacity-60 hover:opacity-100 transition-opacity">Community</a>
            <a href="#practical-tips" className="link-underline text-sm opacity-60 hover:opacity-100 transition-opacity">Tips</a>
          </div>

          <div className="w-16 h-px bg-gradient-to-r from-transparent via-vermilion/40 to-transparent mx-auto mb-8" />

          <p className="text-sm opacity-40 mb-2">
            Inspired by "Ikigai: The Japanese Secret to a Long and Happy Life" by Héctor García & Francesc Miralles
          </p>
          <p className="text-xs opacity-30">
            Built with passion, animated with purpose.
          </p>
        </div>
      </div>
    </footer>
  )
}
