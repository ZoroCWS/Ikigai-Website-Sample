import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function WabiSabi() {
  const sectionRef = useRef(null)
  const elementsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      elementsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { y: 40, opacity: 0, filter: 'blur(12px)' },
          {
            y: 0, opacity: 1, filter: 'blur(0px)',
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
            delay: i * 0.2,
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const principles = [
    {
      kanji: '侘寂',
      title: 'Wabi-Sabi',
      description: 'Finding beauty in imperfection and impermanence. A cracked teacup, a moss-covered stone, the wrinkles on a face — see the beauty in the natural cycle of growth and decay.',
    },
    {
      kanji: '一期一会',
      title: 'Ichi-go Ichi-e',
      description: 'This moment exists only now and won\'t come again. Treat every encounter as a once-in-a-lifetime treasure — even a simple cup of tea with a friend becomes sacred.',
    },
    {
      kanji: '改善',
      title: 'Kaizen',
      description: 'Continuous improvement through tiny, consistent steps. Rather than overwhelming yourself with drastic changes, focus on small daily improvements that compound over time.',
    },
  ]

  return (
    <section id="wabi-sabi" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0"
           style={{
             background: 'linear-gradient(180deg, transparent 0%, rgba(233,196,106,0.05) 50%, transparent 100%)',
           }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div ref={el => elementsRef.current[0] = el} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-6 tracking-wider uppercase">
            The Mindset
          </span>
          <h2 className="font-mincho text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Art of <span className="text-gradient">Imperfection</span>
          </h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Three Japanese philosophies that transform how we see the world
          </p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {principles.map((p, i) => (
            <div
              key={p.title}
              ref={el => elementsRef.current[i + 1] = el}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}
            >
              <div className="flex-1 flex justify-center">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 to-vermilion/10
                                animate-pulse-soft" />
                  <div className="absolute inset-4 rounded-full glass-strong flex items-center justify-center
                                group hover:scale-105 transition-transform duration-700">
                    <span className="font-mincho text-5xl md:text-6xl font-bold text-gradient">{p.kanji}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 text-center lg:text-left">
                <h3 className="font-mincho text-3xl md:text-4xl font-bold mb-4">{p.title}</h3>
                <div className="w-16 h-0.5 bg-gradient-to-r from-gold to-transparent mx-auto lg:mx-0 mb-6" />
                <p className="text-lg leading-relaxed opacity-75">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
