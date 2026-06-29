import { createContext, useContext, useEffect, useState } from 'react'

const RigiContext = createContext({ ready: false })

export function useRigi() {
  return useContext(RigiContext)
}

const RIGI_TENANT_URL = 'YOUR_RIGI_TENANT_URL'

export default function RigiProvider({ children }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!RIGI_TENANT_URL || RIGI_TENANT_URL === 'YOUR_RIGI_TENANT_URL') {
      console.info('[Rigi] No tenant URL configured — skipping RigiJS initialization.')
      return
    }

    const existingScript = document.getElementById('rigi-script')
    if (existingScript) {
      existingScript.onload = () => setReady(true)
      if (existingScript.readyState === 'complete' || existingScript.readyState === 'loaded') {
        setReady(true)
      }
      return
    }

    const script = document.createElement('script')
    script.id = 'rigi-script'
    script.src = `${RIGI_TENANT_URL}/lib/rigi.min.js`
    script.async = true
    script.defer = true
    script.onload = () => {
      console.info('[Rigi] RigiJS loaded successfully.')
      setReady(true)
    }
    script.onerror = () => {
      console.warn('[Rigi] Failed to load RigiJS. Check your tenant URL.')
    }

    document.head.appendChild(script)

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  return (
    <RigiContext.Provider value={{ ready }}>
      {children}
    </RigiContext.Provider>
  )
}
