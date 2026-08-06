import Link from "next/link"
import SoftwareProjectCard from "./SoftwareProjectCard"
import { softwareProjects } from "@/lib/data"

export default function SoftwareProjectsSection() {
  return (
    <section id="projects" className="py-12 sm:py-16 scroll-mt-20">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="border-t border-border pt-8 sm:pt-10">
          <div className="mb-8 flex items-end justify-between sm:mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Engineering</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Software Development Projects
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {softwareProjects.map((project) => (
              <SoftwareProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
