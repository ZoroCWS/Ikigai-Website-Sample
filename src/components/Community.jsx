import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Community() {
  const sectionRef = useRef(null)
  const nodesRef = useRef([])
  const linesRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      nodesRef.current.forEach((node, i) => {
        if (!node) return
        gsap.fromTo(node,
          { scale: 0, opacity: 0 },
          {
            scale: 1, opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
            },
            delay: i * 0.1,
          }
        )
      })

      if (linesRef.current) {
        const lines = linesRef.current.querySelectorAll('line')
        lines.forEach((line, i) => {
          const length = Math.sqrt(
            Math.pow(parseFloat(line.getAttribute('x2')) - parseFloat(line.getAttribute('x1')), 2) +
            Math.pow(parseFloat(line.getAttribute('y2')) - parseFloat(line.getAttribute('y1')), 2)
          )
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
          gsap.to(line, {
            strokeDashoffset: 0,
            duration: 1,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 50%',
            },
            delay: 0.5 + i * 0.1,
          })
        })
      }

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(card,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1,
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

  const nodes = [
    { x: 150, y: 120, r: 20, color: '#E76F51' },
    { x: 280, y: 80, r: 16, color: '#2A9D8F' },
    { x: 400, y: 140, r: 22, color: '#E9C46A' },
    { x: 100, y: 240, r: 14, color: '#8B5CF6' },
    { x: 250, y: 220, r: 24, color: '#FFB7C5' },
    { x: 380, y: 260, r: 18, color: '#2A9D8F' },
    { x: 200, y: 320, r: 12, color: '#E76F51' },
    { x: 340, y: 340, r: 15, color: '#E9C46A' },
  ]

  const connections = [
    [0, 1], [0, 3], [1, 2], [1, 4], [2, 5],
    [3, 4], [4, 5], [4, 6], [5, 7], [6, 7],
  ]

  return (
    <section id="community" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-6 tracking-wider uppercase">
              Connection
            </span>
            <h2 className="font-mincho text-4xl md:text-5xl font-bold mb-6 leading-tight">
              The Power of <span className="text-gradient">Moai</span>
            </h2>
            <p className="text-lg leading-relaxed opacity-75 mb-8">
              In Okinawa, <span className="font-mincho font-semibold">moai</span> are close-knit groups of lifelong friends 
              who support each other emotionally and financially. Research shows that people with strong 
              social connections tend to live longer, happier lives.
            </p>
            <p className="text-lg leading-relaxed opacity-75 mb-8">
              These bonds are so important that Okinawans create them from childhood — forming groups 
              of about five people who commit to being there for each other through all of life's chapters.
            </p>

            <div ref={el => cardsRef.current[0] = el} className="glass p-6 mb-4">
              <div className="flex items-start gap-4">
                <span className="text-2xl">🤝</span>
                <div>
                  <h4 className="font-mincho font-bold mb-1">Lifelong Bonds</h4>
                  <p className="text-sm opacity-70">Groups that meet regularly, share stories, and help each other out for life.</p>
                </div>
              </div>
            </div>
            <div ref={el => cardsRef.current[1] = el} className="glass p-6 mb-4">
              <div className="flex items-start gap-4">
                <span className="text-2xl">💛</span>
                <div>
                  <h4 className="font-mincho font-bold mb-1">Emotional Safety Net</h4>
                  <p className="text-sm opacity-70">Originally a financial safety net, now primarily emotional support through all of life.</p>
                </div>
              </div>
            </div>
            <div ref={el => cardsRef.current[2] = el} className="glass p-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl">🌿</span>
                <div>
                  <h4 className="font-mincho font-bold mb-1">Active Engagement</h4>
                  <p className="text-sm opacity-70">Regular meetings keep members socially engaged, reducing isolation and extending life.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <svg viewBox="0 0 500 400" className="w-full max-w-md">
              <defs>
                <filter id="nodeGlow">
                  <feGaussianBlur stdDeviation="6" result="glow"/>
                  <feMerge>
                    <feMergeNode in="glow"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              <g ref={linesRef}>
                {connections.map(([a, b], i) => (
                  <line
                    key={i}
                    x1={nodes[a].x} y1={nodes[a].y}
                    x2={nodes[b].x} y2={nodes[b].y}
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.15"
                  />
                ))}
              </g>

              {nodes.map((node, i) => (
                <g key={i} ref={el => nodesRef.current[i] = el}>
                  <circle
                    cx={node.x} cy={node.y} r={node.r + 8}
                    fill={node.color}
                    opacity="0.15"
                    filter="url(#nodeGlow)"
                  />
                  <circle
                    cx={node.x} cy={node.y} r={node.r}
                    fill={node.color}
                    opacity="0.8"
                    className="cursor-pointer hover:opacity-100 transition-opacity"
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
