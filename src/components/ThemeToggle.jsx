import { useState, useEffect, useCallback, useRef } from 'react'
import { useTheme } from 'next-themes'
import gsap from 'gsap'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const btnRef = useRef(null)
  const iconRef = useRef(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = useCallback(() => {
    const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)

    if (iconRef.current) {
      gsap.fromTo(iconRef.current,
        { rotation: 0, scale: 0.5, opacity: 0 },
        { rotation: 360, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
      )
    }
  }, [resolvedTheme, setTheme])

  if (!mounted) {
    return <div className="w-10 h-10 rounded-full bg-white/10" />
  }

  return (
    <button
      ref={btnRef}
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-full flex items-center justify-center
                 bg-white/10 backdrop-blur-md border border-white/20
                 hover:bg-white/20 transition-colors duration-300 cursor-pointer group"
      aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <span ref={iconRef} className="block text-lg">
        {resolvedTheme === 'dark' ? '☀️' : '🌙'}
      </span>
      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs
                        opacity-0 group-hover:opacity-100 transition-opacity duration-200
                        whitespace-nowrap pointer-events-none">
        {resolvedTheme === 'dark' ? 'Light' : 'Dark'}
      </span>
    </button>
  )
}
