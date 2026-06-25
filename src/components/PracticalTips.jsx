import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function PracticalTips() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
            },
            delay: (i % 3) * 0.1,
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const tips = [
    { icon: '🌅', title: 'Start Your Morning with Intention', text: 'Begin each day by asking: What is my ikigai today? Even small purposes give direction.' },
    { icon: '🍵', title: 'Practice Hara Hachi Bu', text: 'Eat until you\'re 80% full. This Okinawan secret promotes longevity and mindful eating.' },
    { icon: '🚶', title: 'Move Naturally Every Day', text: 'Walk, garden, stretch. The Okinawans don\'t go to gyms — they move naturally throughout the day.' },
    { icon: '📝', title: 'Keep a Gratitude Journal', text: 'Write down three things you\'re grateful for each day. It rewires your brain for happiness.' },
    { icon: '🎨', title: 'Find Flow in Daily Tasks', text: 'Whether cooking, writing, or gardening — lose yourself completely in the activity.' },
    { icon: '👥', title: 'Build Your Moai', text: 'Invest in deep friendships. Create a small circle of people who support and inspire you.' },
    { icon: '🌳', title: 'Spend Time in Nature', text: 'Shinrin-yoku (forest bathing) reduces stress, boosts immunity, and enhances creativity.' },
    { icon: '📖', title: 'Never Stop Learning', text: 'Read, explore, stay curious. The centenarians of Okinawa never stop being students of life.' },
    { icon: '😴', title: 'Wake Up with Purpose', text: 'Find something that makes you eager to start each morning. That\'s your ikigai calling.' },
  ]

  return (
    <section id="practical-tips" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-6 tracking-wider uppercase">
            Take Action
          </span>
          <h2 className="font-mincho text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Living Your <span className="text-gradient">Ikigai</span>
          </h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Practical wisdom from the longest-living people on Earth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, i) => (
            <div
              key={tip.title}
              ref={el => cardsRef.current[i] = el}
              className="glass p-8 group hover:scale-[1.02] transition-all duration-500
                         hover:shadow-2xl hover:shadow-gold/10 cursor-default"
            >
              <span className="text-3xl mb-4 block group-hover:scale-110 transition-transform duration-500">
                {tip.icon}
              </span>
              <h4 className="font-mincho text-lg font-bold mb-3">{tip.title}</h4>
              <p className="text-sm leading-relaxed opacity-70">{tip.text}</p>
              <div className="mt-4 h-0.5 w-8 bg-gradient-to-r from-gold to-transparent
                            group-hover:w-16 transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
