"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const ROLES = ["B.Tech CSE Student", "Data Science Intern", "AI/ML Engineer", "LLM & Agentic AI"]

export function Hero() {
  const [typed, setTyped] = useState("")
  const [idx, setIdx] = useState(0)
  const [subIdx, setSubIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[idx % ROLES.length]
    if (!deleting && subIdx === current.length) {
      setTimeout(() => setDeleting(true), 1000)
      return
    }
    if (deleting && subIdx === 0) {
      setDeleting(false)
      setIdx((i) => (i + 1) % ROLES.length)
      return
    }
    const timeout = setTimeout(
      () => {
        setSubIdx((s) => s + (deleting ? -1 : 1))
        setTyped(current.substring(0, subIdx + (deleting ? -1 : 1)))
      },
      deleting ? 40 : 80,
    )
    return () => clearTimeout(timeout)
  }, [subIdx, idx, deleting])

  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8 py-16 md:py-24">
        <motion.div style={{ y }} className="space-y-6">
          <h1 className="text-balance text-3xl md:text-5xl font-semibold">
            Hi, I’m <span className="text-primary">Harsh Mishra</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            {typed}
            <span className="opacity-60">|</span>
          </p>
          <p className="max-w-2xl leading-relaxed">
            Building intelligent products with Machine Learning, LLMs, and data-driven insights. I love shipping
            polished, performant experiences with advanced yet accessible UX.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-md border border-primary/50 px-4 py-2 text-sm hover:bg-primary/10 transition-colors"
            >
              View Projects
            </a>
            <a
              href="/Harsh_Mishra_Resume.pdf"
              className="inline-flex items-center justify-center rounded-md bg-secondary text-secondary-foreground px-4 py-2 text-sm hover:opacity-90 transition-colors"
            >
              Download Resume
            </a>
            <a
              href="https://www.linkedin.com/in/harsh-mishra-290430256/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm border hover:bg-foreground hover:text-background transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/HarshMishra69"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm border hover:bg-foreground hover:text-background transition-colors"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
