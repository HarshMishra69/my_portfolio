"use client"

import { useEffect, useRef } from "react"

export function BackgroundGrid() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // CSS-only pattern: repeating linear gradients for a clean tech grid
    el.style.backgroundImage = `
      radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0),
      radial-gradient(circle at 1px 1px, rgba(0,0,0,0.25) 1px, transparent 0)
    `
    el.style.backgroundSize = "24px 24px, 24px 24px"
    el.style.backgroundPosition = "0 0, 12px 12px"
  }, [])

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-60" />
}
