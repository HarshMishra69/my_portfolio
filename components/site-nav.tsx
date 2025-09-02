"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const SECTIONS = ["about", "skills", "projects", "experience", "publications", "contact"]

export function SiteNav() {
  const [active, setActive] = useState<string>("about")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8 h-14 flex items-center justify-between">
        <a href="#" className="font-mono text-sm tracking-tight">
          {"<"}Harsh<span className="text-primary">.dev</span>
          {"/>"}
        </a>
        <nav className="hidden md:flex items-center gap-4">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={cn(
                "text-sm px-2 py-1 rounded-md transition-colors",
                active === id ? "text-foreground bg-primary/10" : "text-muted-foreground hover:text-foreground",
              )}
              aria-current={active === id ? "page" : undefined}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
