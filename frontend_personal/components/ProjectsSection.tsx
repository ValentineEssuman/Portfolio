import ProjectCard from "./ProjectCard"
import Link from "next/link"
import { researchProjects } from "@/lib/data"

export default function ProjectsSection() {
  return (
    <section className="py-6 sm:py-8">
      <div className="border-t border-border pt-6 sm:pt-8">
        <div className="mb-6 flex items-end justify-between sm:mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Research</p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Research Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm text-primary transition-colors hover:text-primary/80"
          >
            More projects
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {researchProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
