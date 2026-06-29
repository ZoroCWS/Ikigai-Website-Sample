import { useState, useRef, useEffect, useCallback } from 'react'
import { useTheme } from 'next-themes'
import gsap from 'gsap'

const IGNORED_TAGS = new Set([
  'SCRIPT', 'STYLE', 'SVG', 'PATH', 'CIRCLE', 'LINE', 'G',
  'DEFS', 'FILTER', 'SCRIPT', 'META', 'LINK', 'BR',
])

let stringCounter = 0
let originalTextMap = new Map()
let highlightedElements = []
let toolbarEl = null

export default function RigiDemo() {
  const [active, setActive] = useState(false)
  const [showPseudo, setShowPseudo] = useState(false)
  const [stringCount, setStringCount] = useState(0)
  const [mounted, setMounted] = useState(false)
  const btnRef = useRef(null)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const collectTextNodes = useCallback(() => {
    const textNodes = []
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.textContent.trim()) return NodeFilter.FILTER_REJECT
          const parent = node.parentElement
          if (!parent) return NodeFilter.FILTER_REJECT
          if (IGNORED_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT
          if (parent.closest('.rigi-demo-ui')) return NodeFilter.FILTER_REJECT
          if (parent.closest('.rigi-toolbar')) return NodeFilter.FILTER_REJECT
          if (parent.closest('[class*="rigi-"]')) return NodeFilter.FILTER_REJECT
          if (parent.closest('nav')) return NodeFilter.FILTER_REJECT
          const rect = parent.getBoundingClientRect()
          if (rect.width === 0 || rect.height === 0) return NodeFilter.FILTER_REJECT
          return NodeFilter.FILTER_ACCEPT
        }
      }
    )
    let node
    while ((node = walker.nextNode())) {
      textNodes.push(node)
    }
    return textNodes
  }, [])

  const activateDemo = useCallback(() => {
    stringCounter = 0
    originalTextMap.clear()
    highlightedElements = []

    const textNodes = collectTextNodes()

    textNodes.forEach((textNode) => {
      const text = textNode.textContent.trim()
      if (!text || text.length < 2) return

      stringCounter++
      const key = `IKI_${String(stringCounter).padStart(3, '0')}`
      const parent = textNode.parentElement

      if (!parent) return

      originalTextMap.set(parent, {
        originalHTML: parent.innerHTML,
        originalText: textNode.textContent,
      })

      const wrapper = document.createElement('span')
      wrapper.className = 'rigi-highlight'
      wrapper.dataset.rigiKey = key
      wrapper.dataset.rigiId = String(stringCounter)

      const badge = document.createElement('span')
      badge.className = 'rigi-badge'
      badge.textContent = `[${stringCounter}]`
      badge.style.cssText = `
        position: absolute;
        top: -14px;
        left: 0;
        font-size: 9px;
        font-family: monospace;
        background: #E76F51;
        color: white;
        padding: 1px 4px;
        border-radius: 3px;
        line-height: 1;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s ease;
        z-index: 10;
        white-space: nowrap;
      `

      parent.style.position = 'relative'
      parent.insertBefore(wrapper, textNode)
      wrapper.appendChild(badge)
      wrapper.appendChild(textNode.cloneNode(true))
      parent.removeChild(textNode)

      highlightedElements.push({ wrapper, badge, key, text })

      gsap.fromTo(wrapper,
        { backgroundColor: 'rgba(231, 111, 81, 0)' },
        {
          backgroundColor: 'rgba(231, 111, 81, 0.15)',
          duration: 0.3,
          delay: stringCounter * 0.02,
        }
      )

      wrapper.addEventListener('mouseenter', () => {
        badge.style.opacity = '1'
        gsap.to(wrapper, {
          backgroundColor: 'rgba(231, 111, 81, 0.3)',
          duration: 0.2,
        })
      })

      wrapper.addEventListener('mouseleave', () => {
        badge.style.opacity = '0'
        gsap.to(wrapper, {
          backgroundColor: 'rgba(231, 111, 81, 0.15)',
          duration: 0.2,
        })
      })
    })

    setStringCount(stringCounter)

    toolbarEl = document.createElement('div')
    toolbarEl.className = 'rigi-toolbar'
    toolbarEl.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;font-family:'Noto Sans JP',sans-serif;">
        <div style="display:flex;align-items:center;gap:6px;">
          <span style="width:8px;height:8px;border-radius:50%;background:#2A9D8F;display:inline-block;"></span>
          <span style="font-weight:600;font-size:13px;">Rigi Demo Active</span>
        </div>
        <span style="opacity:0.5;font-size:12px;">${stringCounter} strings detected</span>
        <button id="rigi-toggle-pseudo" style="
          background:rgba(255,255,255,0.15);
          border:1px solid rgba(255,255,255,0.2);
          color:inherit;
          padding:4px 10px;
          border-radius:6px;
          font-size:11px;
          cursor:pointer;
          transition:background 0.2s;
        ">Pseudo Language: OFF</button>
      </div>
    `
    document.body.appendChild(toolbarEl)

    gsap.fromTo(toolbarEl,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
    )

    document.getElementById('rigi-toggle-pseudo')?.addEventListener('click', () => {
      setShowPseudo(prev => {
        const next = !prev
        document.getElementById('rigi-toggle-pseudo').textContent = `Pseudo Language: ${next ? 'ON' : 'OFF'}`
        return next
      })
    })

    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }, [collectTextNodes, resolvedTheme, setTheme])

  const deactivateDemo = useCallback(() => {
    gsap.to(toolbarEl, {
      y: 60, opacity: 0, duration: 0.3, ease: 'power2.in',
      onComplete: () => {
        toolbarEl?.remove()
        toolbarEl = null
      }
    })

    highlightedElements.forEach(({ wrapper, badge }, i) => {
      gsap.to(wrapper, {
        backgroundColor: 'rgba(231, 111, 81, 0)',
        duration: 0.2,
        delay: i * 0.01,
        onComplete: () => {
          const parent = wrapper.parentNode
          if (parent) {
            const textNode = document.createTextNode(wrapper.textContent)
            parent.replaceChild(textNode, wrapper)
            parent.style.position = ''
          }
        }
      })
    })

    highlightedElements = []
    originalTextMap.clear()
    stringCounter = 0
    setStringCount(0)
    setShowPseudo(false)
  }, [])

  useEffect(() => {
    return () => {
      if (active) {
        toolbarEl?.remove()
        highlightedElements.forEach(({ wrapper }) => {
          const parent = wrapper.parentNode
          if (parent) {
            const textNode = document.createTextNode(wrapper.textContent)
            parent.replaceChild(textNode, wrapper)
          }
        })
      }
    }
  }, [active])

  const toggleDemo = useCallback(() => {
    if (active) {
      deactivateDemo()
      setActive(false)
    } else {
      activateDemo()
      setActive(true)
    }
  }, [active, activateDemo, deactivateDemo])

  useEffect(() => {
    highlightedElements.forEach(({ wrapper }) => {
      if (showPseudo) {
        const key = wrapper.dataset.rigiKey
        const originalText = wrapper.textContent.replace(/\[.*?\]\s*/g, '').trim()
        wrapper.style.color = '#8B5CF6'
        wrapper.style.fontWeight = '500'
        wrapper.innerHTML = `[${key}] ${originalText} [/${key}]`
      } else {
        wrapper.style.color = ''
        wrapper.style.fontWeight = ''
        const key = wrapper.dataset.rigiKey
        const original = originalTextMap.get(wrapper.parentNode)
        const text = original?.originalText || wrapper.textContent.replace(/\[.*?\]\s*\[\/.*?\]/g, '').trim()
        wrapper.innerHTML = ''
        const badge = document.createElement('span')
        badge.className = 'rigi-badge'
        badge.textContent = `[${wrapper.dataset.rigiId}]`
        badge.style.cssText = `
          position: absolute; top: -14px; left: 0; font-size: 9px; font-family: monospace;
          background: #E76F51; color: white; padding: 1px 4px; border-radius: 3px;
          line-height: 1; pointer-events: none; opacity: 0; transition: opacity 0.2s ease;
          z-index: 10; white-space: nowrap;
        `
        wrapper.appendChild(badge)
        wrapper.appendChild(document.createTextNode(text))
        wrapper.addEventListener('mouseenter', () => { badge.style.opacity = '1' })
        wrapper.addEventListener('mouseleave', () => { badge.style.opacity = '0' })
      }
    })
  }, [showPseudo])

  if (!mounted) return null

  return (
    <button
      ref={btnRef}
      onClick={toggleDemo}
      className="fixed top-24 left-6 z-50 rigi-demo-ui flex items-center gap-2
                 px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-300
                 backdrop-blur-md border cursor-pointer select-none"
      style={{
        background: active
          ? 'linear-gradient(135deg, rgba(231,111,81,0.9), rgba(233,196,106,0.9))'
          : 'rgba(255,255,255,0.12)',
        borderColor: active
          ? 'rgba(231,111,81,0.5)'
          : 'rgba(255,255,255,0.2)',
        color: active ? '#fff' : 'inherit',
        boxShadow: active
          ? '0 4px 20px rgba(231,111,81,0.3)'
          : '0 2px 10px rgba(0,0,0,0.1)',
      }}
      aria-label="Toggle Rigi localization demo"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
      <span>Test Rigi</span>
      {active && stringCount > 0 && (
        <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{ background: 'rgba(255,255,255,0.25)' }}>
          {stringCount}
        </span>
      )}
    </button>
  )
}
