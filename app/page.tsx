import { cn } from "@/lib/utils"
import { Hero } from "@/components/hero"
import { SiteNav } from "@/components/site-nav"
import { AnimatedSection } from "@/components/animated-section"
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"
import { Timelines } from "@/components/timelines"
import { Publications } from "@/components/publications"
import { Contact } from "@/components/contact"
import { CursorFX } from "@/components/cursor-fx"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackgroundGrid } from "@/components/background-grid"

export default function HomePage() {
  return (
    <main className={cn("relative min-h-screen bg-background text-foreground font-sans")}>
      {/* Non-intrusive techy background */}
      <BackgroundGrid />

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Custom cursor */}
      <CursorFX />

      {/* Sticky nav with scroll spy */}
      <SiteNav />

      {/* Hero */}
      <Hero />

      {/* Sections */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8">
        <AnimatedSection id="about" title="About">
          <div className="grid gap-6 md:grid-cols-5">
            <p className="md:col-span-3 leading-relaxed text-pretty">
              I’m Harsh Mishra, a B.Tech CSE student at Bennett University (CGPA 8.45), passionate about AI, Data
              Science, and building intelligent systems. I’ve interned as a Data Science Intern at Coratia Technologies,
              working with real-world datasets and ML pipelines. Recently, I’ve focused on LLMs and agentic AI—exploring
              how to build robust, end-to-end AI features that reason, plan, and act across tools.
            </p>
            <ul className="md:col-span-2 space-y-2 text-sm">
              <li>
                <span className="text-muted-foreground">Location:</span> Greater Noida, India
              </li>
              <li>
                <span className="text-muted-foreground">Email:</span>{" "}
                <a className="underline underline-offset-4" href="mailto:harshmishraactive247@gmail.com">
                  harshmishraactive247@gmail.com
                </a>
              </li>
              <li>
                <span className="text-muted-foreground">Phone:</span>{" "}
                <a className="underline underline-offset-4" href="tel:+918340237415">
                  +91 8340237415
                </a>
              </li>
              <li>
                <span className="text-muted-foreground">LinkedIn:</span>{" "}
                <a
                  className="underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/harsh-mishra-290430256/"
                >
                  /harsh-mishra-290430256
                </a>
              </li>
              <li>
                <span className="text-muted-foreground">GitHub:</span>{" "}
                <a
                  className="underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/HarshMishra69"
                >
                  @HarshMishra69
                </a>
              </li>
              <li>
                <span className="text-muted-foreground">Resume:</span>{" "}
                <a className="underline underline-offset-4" href="/Harsh_Mishra_Resume.pdf" download>
                  Download PDF
                </a>
              </li>
            </ul>
          </div>
        </AnimatedSection>

        <AnimatedSection id="skills" title="Skills">
          <Skills />
        </AnimatedSection>

        <AnimatedSection id="projects" title="Projects">
          <Projects />
        </AnimatedSection>

        <AnimatedSection id="experience" title="Experience">
          <Timelines />
        </AnimatedSection>

        <AnimatedSection id="publications" title="Patents & Publications">
          <Publications />
        </AnimatedSection>

        <AnimatedSection id="contact" title="Contact">
          <Contact />
        </AnimatedSection>
      </div>

      <footer className="mt-16 border-t border-border/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8 py-6 text-sm text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Harsh Mishra</span>
          <div className="flex items-center gap-4">
            <a className="underline underline-offset-4" href="mailto:harshmishraactive247@gmail.com">
              Email
            </a>
            <a className="underline underline-offset-4" href="tel:+918340237415">
              Call
            </a>
            <a
              className="underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/harsh-mishra-290430256/"
            >
              LinkedIn
            </a>
            <a
              className="underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/HarshMishra69"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
