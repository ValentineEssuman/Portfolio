import Image from "next/image"
import type { ResearchProject } from "@/lib/data"

interface ProjectCardProps {
  project: ResearchProject
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const body = (
    <>
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.image || "/images/project-placeholder.svg"}
          alt={project.title}
          width={400}
          height={300}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/40 transition-opacity duration-300 group-hover:bg-background/20" />
        {project.published && (
          <span className="absolute right-3 top-3 rounded-sm border border-primary/40 bg-background/70 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-primary backdrop-blur-sm">
            Published
          </span>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="text-pretty text-sm font-medium leading-snug text-card-foreground">
          {project.title}
        </h3>
        {project.tags && project.tags.length > 0 && (
          <p className="mt-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:mt-3">
            {project.tags.join(" / ")}
          </p>
        )}
      </div>
    </>
  )

  const className =
    "group relative block overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.98]"

  if (project.link) {
    return (
      <a href={project.link} target="_blank" rel="noopener noreferrer" className={className}>
        {body}
      </a>
    )
  }

  return <div className={className}>{body}</div>
}
