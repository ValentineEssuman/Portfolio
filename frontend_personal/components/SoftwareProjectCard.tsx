import Image from "next/image"
import type { SoftwareProject } from "@/lib/data"

export default function SoftwareProjectCard({ project }: { project: SoftwareProject }) {
  const card = (
    <>
      <div className="p-3 sm:p-4">
        <h3 className="text-pretty text-sm font-medium leading-snug text-card-foreground">
          {project.title}
        </h3>
      </div>
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.image || "/images/project-placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/30 transition-opacity duration-300 group-hover:bg-background/10" />
      </div>
      {project.tags.length > 0 && (
        <p className="p-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:p-4">
          {project.tags.join(" / ")}
        </p>
      )}
    </>
  )

  const className =
    "group overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.98]"

  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className={`block ${className}`}>
      {card}
    </a>
  ) : (
    <div className={className}>{card}</div>
  )
}
