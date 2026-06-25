import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function WhatIsIkigai() {
  const sectionRef = useRef(null)
  const textRefs = useRef([])
  const cardRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      textRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(el,
          { y: 60, opacity: 0, filter: 'blur(8px)' },
          {
            y: 0, opacity: 1, filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 50%',
              scrub: 1,
            }
          }
        )
      })

      cardRefs.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(card,
          { y: 80, opacity: 0, scale: 0.9 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            }
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const concepts = [
    {
      kanji: '熱情',
      title: 'Passion',
      subtitle: 'What you love',
      description: 'The activities and pursuits that make your heart sing. The things you would do even if no one paid you.',
      color: 'from-vermilion/20 to-vermilion/5',
    },
    {
      kanji: '使命',
      title: 'Mission',
      subtitle: 'What the world needs',
      description: 'The problems you can solve for others, contributing to your community or society at large.',
      color: 'from-matcha/20 to-matcha/5',
    },
    {
      kanji: '天職',
      title: 'Vocation',
      subtitle: 'What you are good at',
      description: 'Your innate skills, talents, and the crafts you have spent hours mastering.',
      color: 'from-gold/20 to-gold/5',
    },
    {
      kanji: '職業',
      title: 'Profession',
      subtitle: 'What you can be paid for',
      description: 'The market reality — skills that people are willing to invest in.',
      color: 'from-fuji/20 to-fuji/5',
    },
  ]

  return (
    <section id="what-is-ikigai" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="kanji-bg text-[40vw] -top-20 -right-20">理</div>

      <div className="max-w-6xl mx-auto">
        <div ref={el => textRefs.current[0] = el} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-6 tracking-wider uppercase">
            The Philosophy
          </span>
          <h2 className="font-mincho text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            What is <span className="text-gradient">Ikigai</span>?
          </h2>
        </div>

        <div ref={el => textRefs.current[1] = el} className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-lg md:text-xl leading-relaxed opacity-80">
            Ikigai (生きがい) is a Japanese concept that translates roughly to 
            <span className="font-mincho font-semibold"> "a reason for being"</span>. 
            It is the happiness of always being busy — the joy of having purpose that 
            makes you leap out of bed every morning. The word combines 
            <span className="font-mincho"> iki</span> (life) and 
            <span className="font-mincho"> gai</span> (value or worth).
          </p>
        </div>

        <div ref={el => textRefs.current[2] = el} className="mb-12 text-center">
          <h3 className="font-mincho text-2xl md:text-3xl font-semibold mb-4">
            The Four Pillars
          </h3>
          <p className="opacity-60 max-w-xl mx-auto">
            Your ikigai sits at the intersection of these four elements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {concepts.map((concept, i) => (
            <div
              key={concept.title}
              ref={el => cardRefs.current[i] = el}
              className="glass p-8 lg:p-10 group hover:scale-[1.02] transition-all duration-500
                         hover:shadow-2xl hover:shadow-vermilion/10 cursor-default"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${concept.color}
                              flex items-center justify-center mb-6 group-hover:scale-110
                              transition-transform duration-500`}>
                <span className="font-mincho text-2xl font-bold">{concept.kanji}</span>
              </div>
              <h4 className="font-mincho text-2xl font-bold mb-2">{concept.title}</h4>
              <p className="text-sm font-medium opacity-60 mb-4 uppercase tracking-wider">{concept.subtitle}</p>
              <p className="text-base leading-relaxed opacity-75">{concept.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
