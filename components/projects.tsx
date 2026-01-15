"use client"

import { motion } from "framer-motion"

type Project = {
  title: string
  description: string
  stack: string[]
  links: { label: string; href: string }[]
}

const PROJECTS: Project[] = [
  {
    title: "Insightify Churn Prediction App",
    description:
      "AI-Powered Customer Intelligence Hub: Data science app with business metric visualization and AI-driven retention strategies.",
    stack: ["Python", "Flask", "Scikit-learn", "TensorFlow", "Gemini API", "Render"],
    links: [
      { label: "GitHub", href: "https://github.com/HarshMishra69" },
      { label: "Live Demo", href: "#" },
    ],
  },
  {
    title: "Amazon Sales Analysis (Power BI)",
    description:
      "Interactive dashboard for Amazon sales trends and customer insights with cleaned, integrated data and KPIs.",
    stack: ["Power BI", "Excel"],
    links: [{ label: "GitHub", href: "https://github.com/HarshMishra69" }],
  },
  {
    title: "EV ChargeMap – EV Charging Station Tracker",
    description:
      "A smart EV Charging Station Tracking System built using Flask, MySQL, Leaflet, and AI-based Demand Prediction.",
    stack: ["Python, MySQL, Pandas, Scikit-learn, Flask, HTML, CSS, JavaScript, Leaflet, GitHub,Railway"],
    links: [{ label: "GitHub", href: "https://github.com/HarshMishra69/EV-ChargeMap" }],
  },
  {
    title: "JourneyBook",
    description:
      "Travel diary that enriches entries with real-time weather to help travelers plan and relive adventures.",
    stack: ["Python", "HTML", "CSS", "JavaScript", "Google Maps API", "OpenWeather API"],
    links: [{ label: "GitHub", href: "https://github.com/HarshMishra69" }],
  },
]

export function Projects() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {PROJECTS.map((p) => (
        <motion.article
          key={p.title}
          whileHover={{ y: -4 }}
          className="rounded-lg border border-border/60 p-5 bg-background/40"
        >
          <h3 className="text-lg font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/30">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3">
            {p.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("#") ? "_self" : "_blank"}
                rel={l.href.startsWith("#") ? undefined : "noopener noreferrer"}
                className="text-sm underline underline-offset-4 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  )
}
