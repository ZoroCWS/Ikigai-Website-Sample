import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const rules = [
  { number: '01', title: 'Stay Active', subtitle: 'Don\'t retire', kanji: '活', description: 'Those who stay active stay passionate about life. The world\'s longest-lived people work well into their 80s and 90s, never truly retiring.', color: 'vermilion' },
  { number: '02', title: 'Take It Slow', subtitle: 'Don\'t rush', kanji: '緩', description: 'Being in a hurry has negative effects on quality of life. Take your time and find meaning in the unhurried moments.', color: 'matcha' },
  { number: '03', title: 'Don\'t Fill Your Stomach', subtitle: 'Hara hachi bu', kanji: '腹', description: 'Eat until you are 80% full. The Okinawans say: "Hara hachi bu" — this simple practice is one of the most scientifically backed for longevity.', color: 'gold' },
  { number: '04', title: 'Surround Yourself with Good Friends', subtitle: 'Build your moai', kanji: '友', description: 'Having great relationships is linked to happiness and longevity. Okinawans prioritize spending time together in their community.', color: 'fuji' },
  { number: '05', title: 'Get in Shape for Your Next Birthday', subtitle: 'Move daily', kanji: '動', description: 'Exercise is a huge component of longevity. Even five minutes of movement, like radio taiso, can make a difference.', color: 'vermilion' },
  { number: '06', title: 'Smile', subtitle: 'Be grateful', kanji: '笑', description: 'Recognize what isn\'t great, but never forget the privilege of being here now in a world full of possibilities.', color: 'matcha' },
  { number: '07', title: 'Reconnect with Nature', subtitle: 'Shinrin-yoku', kanji: '森', description: 'Spend time in nature — breathing fresh air, taking walks. It boosts productivity, enhances mood, and improves memory.', color: 'gold' },
  { number: '08', title: 'Give Thanks', subtitle: 'Appreciate', kanji: '謝', description: 'Gratitude reminds you of the best things in your life. Share appreciation for family, friends, and yourself.', color: 'fuji' },
  { number: '09', title: 'Live in the Moment', subtitle: 'Ichi-go ichi-e', kanji: '今', description: 'Stop regretting the past and fearing the future. Today is all you have. Make it worth remembering.', color: 'vermilion' },
  { number: '10', title: 'Follow Your Ikigai', subtitle: 'Your purpose', kanji: '道', description: 'Discover what drives you and let it lead you. Having an ikigai adds purpose to life and brings lasting happiness.', color: 'matcha' },
]

export default function TenRules() {
  const sectionRef = useRef(null)
  const scrollContainerRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = scrollContainerRef.current
      if (!container) return

      const totalScroll = container.scrollWidth - window.innerWidth

      gsap.to(container, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${totalScroll}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        }
      })

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(card,
          { opacity: 0.3, scale: 0.85, filter: 'blur(4px)' },
          {
            opacity: 1, scale: 1, filter: 'blur(0px)',
            scrollTrigger: {
              trigger: card,
              containerAnimation: gsap.getById?.('tenRulesScroll'),
              start: 'left 80%',
              end: 'left 40%',
              scrub: true,
              horizontal: true,
            }
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="ten-rules" ref={sectionRef} className="relative overflow-hidden bg-mesh">
      <div className="absolute top-0 left-0 right-0 pt-24 pb-8 px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-6 tracking-wider uppercase">
            The Wisdom
          </span>
          <h2 className="font-mincho text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            The 10 Rules of <span className="text-gradient">Ikigai</span>
          </h2>
          <p className="text-lg opacity-70 max-w-2xl">
            Distilled from hundreds of interviews with the centenarians of Ogimi, Okinawa.
          </p>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex items-center gap-8 px-6 pt-48 pb-20"
        style={{ width: `${rules.length * 420}px` }}
      >
        {rules.map((rule, i) => (
          <div
            key={rule.number}
            ref={el => cardsRef.current[i] = el}
            className="flex-shrink-0 w-[380px] glass-strong p-8 lg:p-10 group
                       hover:scale-[1.03] transition-all duration-500
                       hover:shadow-2xl relative overflow-hidden"
            style={{ height: '480px' }}
          >
            <div className="absolute top-4 right-4 font-mincho text-8xl font-extrabold opacity-[0.06]">
              {rule.kanji}
            </div>

            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl
                           bg-${rule.color}/20 mb-6 group-hover:scale-110 transition-transform duration-500`}>
              <span className="font-mincho text-2xl font-bold">{rule.kanji}</span>
            </div>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-sm font-mono opacity-40">{rule.number}</span>
              <h3 className="font-mincho text-2xl font-bold">{rule.title}</h3>
            </div>

            <p className="text-sm font-medium opacity-50 uppercase tracking-wider mb-4">
              {rule.subtitle}
            </p>

            <p className="text-base leading-relaxed opacity-75">
              {rule.description}
            </p>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                 style={{
                   backgroundImage: `linear-gradient(to right, var(--color-${rule.color === 'vermilion' ? 'accent' : rule.color === 'matcha' ? 'secondary' : rule.color === 'gold' ? 'gold' : 'primary'}), transparent)`
                 }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
