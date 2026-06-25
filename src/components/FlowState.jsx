import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function FlowState() {
  const sectionRef = useRef(null)
  const layersRef = useRef([])
  const textRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      layersRef.current.forEach((layer, i) => {
        if (!layer) return
        gsap.to(layer, {
          y: `${(i + 1) * -80}`,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        })
      })

      if (textRef.current) {
        gsap.fromTo(textRef.current,
          { y: 100, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 80%',
            }
          }
        )
      }

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(card,
          { y: 60, opacity: 0, filter: 'blur(10px)' },
          {
            y: 0, opacity: 1, filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
            delay: i * 0.15,
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const flowElements = [
    { text: 'Total absorption', icon: '🌊' },
    { text: 'Loss of time awareness', icon: '⏰' },
    { text: 'Intrinsic motivation', icon: '✨' },
    { text: 'Merging of action & awareness', icon: '🧘' },
    { text: 'Sense of control', icon: '🎯' },
    { text: 'Transformative experience', icon: '🦋' },
  ]

  return (
    <section id="flow-state" ref={sectionRef} className="relative overflow-hidden min-h-screen">
      <div ref={el => layersRef.current[0] = el}
           className="absolute inset-0 opacity-20"
           style={{
             background: 'radial-gradient(ellipse at 30% 20%, rgba(42,157,143,0.4) 0%, transparent 60%)',
           }}
      />
      <div ref={el => layersRef.current[1] = el}
           className="absolute inset-0 opacity-15"
           style={{
             background: 'radial-gradient(ellipse at 70% 60%, rgba(231,111,81,0.3) 0%, transparent 50%)',
           }}
      />
      <div ref={el => layersRef.current[2] = el}
           className="absolute inset-0 opacity-10"
           style={{
             background: 'radial-gradient(ellipse at 50% 80%, rgba(139,92,246,0.3) 0%, transparent 50%)',
           }}
      />

      <div className="relative z-10 section-padding max-w-6xl mx-auto">
        <div ref={textRef}>
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-6 tracking-wider uppercase">
            The Experience
          </span>
          <h2 className="font-mincho text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Finding Your <span className="text-gradient">Flow</span>
          </h2>
          <p className="text-lg md:text-xl opacity-70 max-w-3xl mb-16 leading-relaxed">
            The state of total absorption — when you're so immersed in an activity that 
            time disappears. Mihaly Csikszentmihalyi called it <span className="font-mincho font-semibold">flow</span>, 
            and the Okinawan centenarians experience it daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flowElements.map((el, i) => (
            <div
              key={el.text}
              ref={el_ => cardsRef.current[i] = el_}
              className="glass p-8 group hover:scale-[1.03] transition-all duration-500
                         hover:shadow-2xl hover:shadow-matcha/10 cursor-default"
            >
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform duration-500">
                {el.icon}
              </span>
              <h4 className="font-mincho text-xl font-bold mb-2">{el.text}</h4>
              <div className="w-12 h-0.5 bg-gradient-to-r from-matcha to-transparent
                            group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>

        <div className="mt-20 text-center glass-strong p-12 max-w-3xl mx-auto">
          <span className="font-mincho text-5xl md:text-6xl block mb-4">flow</span>
          <p className="text-lg opacity-70 leading-relaxed italic">
            "When you are fully immersed in something that matters to you, 
            time disappears and life feels rich."
          </p>
          <p className="mt-4 text-sm opacity-50">— García & Miralles</p>
        </div>
      </div>
    </section>
  )
}
