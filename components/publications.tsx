"use client"

export function Publications() {
  return (
    <div className="space-y-4">
      <article className="rounded-lg border border-border/60 p-5 bg-background/40">
        <h3 className="text-lg font-semibold">
          Transforming Truth: Transformer-Based Models for Fake Data Detection on the Web
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">Conference: ICICCT-2024</p>
        <a
          href="#"
          className="mt-3 inline-flex text-sm underline underline-offset-4 hover:text-foreground"
          target="_blank"
          rel="noopener noreferrer"
        >
          View
        </a>
      </article>
      {/* Add more entries here if needed */}
    </div>
  )
}
