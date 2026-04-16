import Image from "next/image"

interface Project {
  id: number
  title: string
  image: string
  published: boolean
  tags?: string[]
}

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.98]">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          width={400}
          height={300}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/40 transition-opacity duration-300 group-hover:bg-background/20" />
        {project.published && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
            Published
          </span>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="text-pretty text-sm font-medium leading-snug text-card-foreground">
          {project.title}
        </h3>
        {project.tags && (
          <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground sm:text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
