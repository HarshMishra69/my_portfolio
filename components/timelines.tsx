"use client"

type Item = {
  title: string
  org: string
  meta: string
  details: string[]
}

const EXPERIENCE: Item[] = [
  {
    title: "Data Science Intern",
    org: "Coratia Technologies",
    meta: "July 2024 – August 2024",
    details: [
      "Hands-on data analysis, ML algorithms, and model building.",
      "Worked on real-world datasets with predictive modeling and viz.",
      "Proficiency with Python, NumPy, Pandas, Scikit-learn, TensorFlow.",
    ],
  },
]

const EDUCATION: Item[] = [
  {
    title: "B.Tech, Computer Science & Engineering",
    org: "Bennett University, Greater Noida",
    meta: "2022 – 2026 • CGPA: 8.45",
    details: [],
  },
  {
    title: "CBSE (Class XII)",
    org: "S.K.P Vidya Mandir, Bhagalpur, Bihar",
    meta: "2020 – 2022 • Aggregate: 70%",
    details: [],
  },
  {
    title: "ICSE (Class X)",
    org: "Mount Assisi School, Bhagalpur, Bihar",
    meta: "2008 – 2020 • Aggregate: 85%",
    details: [],
  },
]

function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="relative border-l border-border/60 pl-6 space-y-6">
      {items.map((it) => (
        <li key={it.title} className="space-y-2">
          <div
            className="absolute -left-1.5 mt-1 h-3 w-3 rounded-full bg-primary"
            style={{ boxShadow: "0 0 0 3px color-mix(in oklch, var(--primary) 20%, transparent)" }}
          />
          <h4 className="font-medium">{it.title}</h4>
          <div className="text-sm text-muted-foreground">{it.org}</div>
          <div className="text-xs text-muted-foreground">{it.meta}</div>
          {it.details.length > 0 && (
            <ul className="list-disc pl-5 text-sm leading-relaxed">
              {it.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}

export function Timelines() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <h3 className="text-lg font-semibold mb-4">Experience</h3>
        <Timeline items={EXPERIENCE} />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Education</h3>
        <Timeline items={EDUCATION} />
      </div>
    </div>
  )
}
