import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function VennDiagram() {
  const sectionRef = useRef(null)
  const svgRef = useRef(null)
  const [hoveredCircle, setHoveredCircle] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const circles = svgRef.current?.querySelectorAll('.venn-circle')
      const labels = svgRef.current?.querySelectorAll('.venn-label')
      const ikigaiText = svgRef.current?.querySelector('.ikigai-center')

      if (circles) {
        circles.forEach((circle, i) => {
          const circumference = circle.getTotalLength ? circle.getTotalLength() : 600
          gsap.set(circle, {
            strokeDasharray: circumference,
            strokeDashoffset: circumference,
          })

          gsap.to(circle, {
            strokeDashoffset: 0,
            duration: 2,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
            },
            delay: i * 0.3,
          })
        })
      }

      if (labels) {
        gsap.fromTo(labels,
          { opacity: 0, scale: 0.5 },
          {
            opacity: 1, scale: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 50%',
            },
            delay: 1,
          }
        )
      }

      if (ikigaiText) {
        gsap.fromTo(ikigaiText,
          { opacity: 0, scale: 0, rotation: -180 },
          {
            opacity: 1, scale: 1, rotation: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 40%',
            },
            delay: 2,
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const circleData = [
    { cx: 200, cy: 180, label: 'What you\nLove', color: '#E76F51', id: 'love' },
    { cx: 350, cy: 180, label: 'What you\nare Good at', color: '#2A9D8F', id: 'good' },
    { cx: 200, cy: 310, label: 'What the\nWorld Needs', color: '#E9C46A', id: 'needs' },
    { cx: 350, cy: 310, label: 'What you can\nbe Paid for', color: '#8B5CF6', id: 'paid' },
  ]

  return (
    <section id="venn-diagram" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-6 tracking-wider uppercase">
            The Intersection
          </span>
          <h2 className="font-mincho text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The <span className="text-gradient">Ikigai</span> Diagram
          </h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            When all four elements of your life align, you discover your true ikigai — 
            your reason for being.
          </p>
        </div>

        <div className="flex justify-center">
          <svg
            ref={svgRef}
            viewBox="0 0 550 500"
            className="w-full max-w-lg md:max-w-xl lg:max-w-2xl"
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="softBlur">
                <feGaussianBlur stdDeviation="2"/>
              </filter>
            </defs>

            {circleData.map((c, i) => (
              <g key={c.id}>
                <circle
                  className="venn-circle"
                  cx={c.cx}
                  cy={c.cy}
                  r="130"
                  fill={c.color}
                  fillOpacity={hoveredCircle === c.id ? 0.25 : 0.12}
                  stroke={c.color}
                  strokeWidth="2"
                  strokeOpacity="0.6"
                  style={{ transition: 'fill-opacity 0.3s ease' }}
                  onMouseEnter={() => setHoveredCircle(c.id)}
                  onMouseLeave={() => setHoveredCircle(null)}
                  filter={hoveredCircle === c.id ? 'url(#glow)' : undefined}
                />
              </g>
            ))}

            <g className="venn-label">
              <text x="120" y="120" textAnchor="middle" className="fill-current font-mincho text-sm font-semibold" opacity="0.9">
                <tspan x="120" dy="0">What you</tspan>
                <tspan x="120" dy="20">Love</tspan>
              </text>
            </g>
            <g className="venn-label">
              <text x="430" y="120" textAnchor="middle" className="fill-current font-mincho text-sm font-semibold" opacity="0.9">
                <tspan x="430" dy="0">What you</tspan>
                <tspan x="430" dy="20">are Good at</tspan>
              </text>
            </g>
            <g className="venn-label">
              <text x="120" y="430" textAnchor="middle" className="fill-current font-mincho text-sm font-semibold" opacity="0.9">
                <tspan x="120" dy="0">What the</tspan>
                <tspan x="120" dy="20">World Needs</tspan>
              </text>
            </g>
            <g className="venn-label">
              <text x="430" y="430" textAnchor="middle" className="fill-current font-mincho text-sm font-semibold" opacity="0.9">
                <tspan x="430" dy="0">What you can</tspan>
                <tspan x="430" dy="20">be Paid for</tspan>
              </text>
            </g>

            <g className="ikigai-center">
              <circle cx="275" cy="245" r="45" fill="url(#centerGrad)" opacity="0.9" />
              <defs>
                <radialGradient id="centerGrad">
                  <stop offset="0%" stopColor="#E76F51" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#E9C46A" stopOpacity="0.2" />
                </radialGradient>
              </defs>
              <text x="275" y="240" textAnchor="middle" className="fill-current font-mincho text-lg font-bold">
                <tspan x="275" dy="0">生きがい</tspan>
                <tspan x="275" dy="22" className="text-xs font-sans font-normal" opacity="0.7">Ikigai</tspan>
              </text>
            </g>

            <g className="venn-label" opacity="0.6">
              <text x="275" y="145" textAnchor="middle" className="fill-current text-xs font-sans">
                <tspan>Passion</tspan>
              </text>
            </g>
            <g className="venn-label" opacity="0.6">
              <text x="340" y="245" textAnchor="middle" className="fill-current text-xs font-sans">
                <tspan>Mission</tspan>
              </text>
            </g>
            <g className="venn-label" opacity="0.6">
              <text x="210" y="245" textAnchor="middle" className="fill-current text-xs font-sans">
                <tspan>Vocation</tspan>
              </text>
            </g>
            <g className="venn-label" opacity="0.6">
              <text x="275" y="350" textAnchor="middle" className="fill-current text-xs font-sans">
                <tspan>Profession</tspan>
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
