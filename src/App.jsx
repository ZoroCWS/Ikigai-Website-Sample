import { useEffect, useRef } from 'react'
import { ThemeProvider } from 'next-themes'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIsIkigai from './components/WhatIsIkigai'
import VennDiagram from './components/VennDiagram'
import TenRules from './components/TenRules'
import FlowState from './components/FlowState'
import WabiSabi from './components/WabiSabi'
import Community from './components/Community'
import PracticalTips from './components/PracticalTips'
import Footer from './components/Footer'
import RigiProvider from './components/RigiProvider'
import RigiDemo from './components/RigiDemo'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const mainRef = useRef(null)

  useEffect(() => {
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RigiProvider>
        <div ref={mainRef} className="relative">
          <div className="noise-overlay" />
          <RigiDemo />
          <Navbar />
          <main>
            <Hero />
            <WhatIsIkigai />
            <VennDiagram />
            <TenRules />
            <FlowState />
            <WabiSabi />
            <Community />
            <PracticalTips />
          </main>
          <Footer />
        </div>
      </RigiProvider>
    </ThemeProvider>
  )
}
