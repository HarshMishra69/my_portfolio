"use client"

import { useState } from "react"

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 1200)
    } catch {}
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-lg border border-border/60 p-5 bg-background/40 space-y-3">
        <h3 className="font-medium">Reach me directly</h3>
        <div className="flex items-center justify-between text-sm">
          <a href="mailto:harshmishraactive247@gmail.com" className="underline underline-offset-4">
            harshmishraactive247@gmail.com
          </a>
          <button
            onClick={() => copy("harshmishraactive247@gmail.com", "email")}
            className="px-2 py-1 rounded border hover:bg-foreground hover:text-background transition-colors"
          >
            {copied === "email" ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="flex items-center justify-between text-sm">
          <a href="tel:+918340237415" className="underline underline-offset-4">
            +91 8340237415
          </a>
          <button
            onClick={() => copy("+918340237415", "phone")}
            className="px-2 py-1 rounded border hover:bg-foreground hover:text-background transition-colors"
          >
            {copied === "phone" ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="flex items-center gap-3 pt-2">
          <a
            className="text-sm underline underline-offset-4"
            href="https://www.linkedin.com/in/harsh-mishra-290430256/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-sm underline underline-offset-4"
            href="https://github.com/HarshMishra69"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="rounded-lg border border-border/60 p-5 bg-background/40 space-y-3">
        <h3 className="font-medium">Resume & Certifications</h3>
        <ul className="list-disc pl-5 text-sm space-y-1">
          <li>
            <a className="underline underline-offset-4" href="/Harsh_Mishra_Resume.pdf" download>
              Resume (PDF)
            </a>
          </li>
          <li>Supervised Machine Learning: Regression</li>
          <li>Supervised Machine Learning: Classification</li>
          <li>Object-Oriented Data Structures in C++</li>
          <li>Algorithmic Toolbox</li>
        </ul>
      </div>
    </div>
  )
}
