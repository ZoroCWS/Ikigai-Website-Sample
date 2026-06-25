import { useRef, useEffect } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef(null)
  const kanjiRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const scrollRef = useRef(null)
  const circlesRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(kanjiRef.current,
        { scale: 0.5, opacity: 0, rotation: -10 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: 'elastic.out(1, 0.5)' }
      )
      .fromTo(titleRef.current?.children || [],
        { y: 80, opacity: 0, skewY: 3 },
        { y: 0, opacity: 1, skewY: 0, duration: 0.8, stagger: 0.15 },
        '-=0.8'
      )
      .fromTo(subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.4'
      )
      .fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.2'
      )

      gsap.to(scrollRef.current, {
        y: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      circlesRef.current.forEach((circle, i) => {
        if (!circle) return
        gsap.to(circle, {
          y: `${(i % 2 === 0 ? -1 : 1) * (20 + i * 5)}`,
          x: `${(i % 3 === 0 ? 1 : -1) * (10 + i * 3)}`,
          duration: 4 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.3,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-mesh" />

      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          ref={el => circlesRef.current[i] = el}
          className="absolute rounded-full animate-pulse-soft"
          style={{
            width: `${100 + i * 60}px`,
            height: `${100 + i * 60}px`,
            top: `${15 + i * 15}%`,
            left: `${10 + i * 18}%`,
            background: [
              'radial-gradient(circle, rgba(231,111,81,0.15) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(42,157,143,0.15) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(233,196,106,0.15) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
              'radial-gradient(circle, rgba(255,183,197,0.1) 0%, transparent 70%)',
            ][i],
          }}
        />
      ))}

      <div className="kanji-bg text-[30vw] md:text-[25vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        生
      </div>
      <div className="kanji-bg text-[20vw] top-[20%] right-[5%]">
        命
      </div>
      <div className="kanji-bg text-[15vw] bottom-[10%] left-[5%]">
        目
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div ref={kanjiRef} className="mb-8">
          <span className="font-mincho text-[120px] md:text-[180px] lg:text-[220px] font-extrabold leading-none text-gradient block">
            生きがい
          </span>
        </div>

        <div ref={titleRef} className="overflow-hidden">
          <h1 className="font-mincho text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
            The Japanese Secret
          </h1>
        </div>
        <div ref={titleRef} className="overflow-hidden">
          <h1 className="font-mincho text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            to a Long & Happy Life
          </h1>
        </div>

        <p ref={subtitleRef} className="text-lg md:text-xl lg:text-2xl opacity-70 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Discover the ancient Okinawan philosophy of finding your purpose — 
          the intersection of what you love, what you're good at, 
          what the world needs, and what you can be paid for.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#what-is-ikigai" className="btn-magnetic btn-primary text-lg">
            Explore Ikigai
          </a>
          <a href="#venn-diagram" className="btn-magnetic btn-glass text-lg">
            The Diagram
          </a>
        </div>
      </div>

      <div ref={scrollRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-current rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
