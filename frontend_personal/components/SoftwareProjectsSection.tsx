import Image from "next/image"
import Link from "next/link"

interface SoftwareProject {
  id: number
  title: string
  image: string
  tags: string[]
}

const softwareProjects: SoftwareProject[] = [
  {
    id: 1,
    title: "Building Management System for Smart Building",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "images/industrial_automation.jpg?height=300&width=400",
    published: false,
    tags: ["Industrail IOT", "SCADA","Automation"],
    },
  {
    id: 2,
    title: "Electric Vehicle Charging Infrastructure with IoT Based  Three-way Automatic Switch",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/placeholder.svg?height=300&width=400",
    tags: ["Computer Vision", "IoT"],
  },
  {
    id: 3,
    title: "Project Food: Cross platform ecosystem for food vendors",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/placeholder.svg?height=300&width=400",
    tags: ["React Native", "Node.js"],
  },
  {
    id: 4,
    title: "Project Citizen: Crowd source crime/disaster response system",
    image: "/placeholder.svg?height=300&width=400",
    tags: ["Flutter", "Firebase"],
  },
]

export default function SoftwareProjectsSection() {
  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="border-t border-border pt-8 sm:pt-10">
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <h2 className="text-base font-semibold text-foreground sm:text-lg">
              Software Development Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm text-primary transition-colors hover:text-primary/80"
            >
              {"more projects >"}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {softwareProjects.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.98]"
              >
                <div className="p-3 sm:p-4">
                  <h3 className="text-pretty text-sm font-medium leading-snug text-card-foreground">
                    {project.title}
                  </h3>
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-background/30 transition-opacity duration-300 group-hover:bg-background/10" />
                </div>
                <div className="flex flex-wrap gap-1.5 p-3 sm:gap-2 sm:p-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary sm:text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
