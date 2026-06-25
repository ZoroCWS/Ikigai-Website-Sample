import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { label: 'Ikigai', href: '#what-is-ikigai' },
  { label: 'The Diagram', href: '#venn-diagram' },
  { label: '10 Rules', href: '#ten-rules' },
  { label: 'Flow', href: '#flow-state' },
  { label: 'Wabi-Sabi', href: '#wabi-sabi' },
  { label: 'Community', href: '#community' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const lastScroll = useRef(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const handleScroll = () => {
      const current = window.scrollY
      setIsScrolled(current > 50)

      if (current > lastScroll.current && current > 100) {
        gsap.to(nav, { y: -100, duration: 0.3, ease: 'power2.in' })
      } else {
        gsap.to(nav, { y: 0, duration: 0.3, ease: 'power2.out' })
      }
      lastScroll.current = current
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${isScrolled
          ? 'glass-strong py-3'
          : 'py-5 bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-mincho text-2xl font-bold text-gradient">生きがい</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline text-sm font-medium opacity-70 hover:opacity-100 transition-opacity duration-300"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <button
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {isMobileOpen && (
        <div className="md:hidden glass-strong mt-2 mx-4 p-6 rounded-2xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="block py-3 text-lg font-medium opacity-80 hover:opacity-100 transition-opacity"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 pt-4 border-t border-white/10">
            <ThemeToggle />
          </div>
        </div>
      )}
    </nav>
  )
}
