"use client"

const CATS: { name: string; items: string[] }[] = [
  {
    name: "Programming",
    items: ["Java", "Python", "C++", "C"],
  },
  {
    name: "Web",
    items: ["HTML", "CSS", "JavaScript", "MongoDB", "MySQL", "Firebase"],
  },
  {
    name: "Data & ML",
    items: ["Pandas", "NumPy", "TensorFlow", "Scikit-learn", "Classification", "Regression", "Data Preprocessing"],
  },
  {
    name: "AI",
    items: ["LLMs", "Agentic AI", "Prompt Engineering"],
  },
  {
    name: "Foundations",
    items: ["OOP", "OS", "DBMS", "CN", "MATLAB", "Power BI", "Excel"],
  },
]

export function Skills() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {CATS.map((cat) => (
        <div key={cat.name} className="rounded-lg border border-border/60 p-5 bg-background/40">
          <h3 className="font-medium">{cat.name}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cat.items.map((item) => (
              <li
                key={item}
                className="text-xs px-2 py-1 rounded border border-secondary/30 text-secondary bg-secondary/10"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
