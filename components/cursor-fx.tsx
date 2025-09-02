"use client"

import { useEffect, useRef } from "react"

export function CursorFX() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y

    const onMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate(${x - 4}px, ${y - 4}px)`
    }

    const update = () => {
      rx += (x - rx) * 0.15
      ry += (y - ry) * 0.15
      ring.style.transform = `translate(${rx - 16}px, ${ry - 16}px)`
      requestAnimationFrame(update)
    }
    update()

    const onMouseEnterLink = () => {
      ring.style.width = "48px"
      ring.style.height = "48px"
    }
    const onMouseLeaveLink = () => {
      ring.style.width = "32px"
      ring.style.height = "32px"
    }

    window.addEventListener("mousemove", onMove)
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnterLink)
      el.addEventListener("mouseleave", onMouseLeaveLink)
    })

    return () => {
      window.removeEventListener("mousemove", onMove)
      document.querySelectorAll("a, button").forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterLink)
        el.removeEventListener("mouseleave", onMouseLeaveLink)
      })
    }
  }, [])

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-50 rounded-full border border-primary/70"
        style={{
          width: 32,
          height: 32,
          transition: "width 120ms ease, height 120ms ease",
          boxShadow: "0 0 24px color-mix(in oklch, var(--primary) 25%, transparent)",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-50 rounded-full bg-secondary"
        style={{ width: 8, height: 8, boxShadow: "0 0 12px color-mix(in oklch, var(--secondary) 50%, transparent)" }}
      />
    </>
  )
}
