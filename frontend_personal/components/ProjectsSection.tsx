import ProjectCard from "./ProjectCard"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "Beyond Physical Chaos: Forecasting Of Chaotic Timeseries From The Swinging Sticks Kinetic Sculpture",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "/images/sticks_motion.gif?height=300&width=400",
    published: false,
    tags: ["Dynamical Systems", "Computer Vision"],
  },
  {
    id: 2,
    title: "Model Predictive Control for Dynamic Optimization of Quadrupdel",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "images/mpc.jpg?height=300&width=400",
    published: true,
    tags: ["MPC","Optimization","Control Systems","Robotics"],
  },
  {
    id: 3,
    title: "Discovery of Dynamics of The Swinging Sticks Kinetic System using Data Driven Modeling DMD and SINDy",
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "images/discovery-dynamics.jpg?height=300&width=400",
    published: false,
    tags: ["Dynamic Mode Decomposition","SinDy", "Data-Driven Modelling"],
  },
  {
    id: 4,
    title: "Building Management System fo,
    link: "https://drive.google.com/file/d/14a0WwaYRhhtFOGO9ZI4zj7DwXnJX7R_W/view?usp=drive_link",
    image: "images/industrial_automation.jpg?height=300&width=400",
    published: false,
    tags: ["Industrail IOT", "SCADA","Automation"],
  },
]

export default function ProjectsSection() {
  return (
    <section className="py-6 sm:py-8">
      <div className="border-t border-border pt-6 sm:pt-8">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <h2 className="text-base font-semibold text-foreground sm:text-lg">Research Projects</h2>
          <Link
            href="/projects"
            className="text-sm text-primary transition-colors hover:text-primary/80"
          >
            {"more projects >"}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <a href="#projects" className="text-muted-foreground transition-colors hover:text-primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
            <span className="sr-only">Scroll to projects</span>
          </a>
        </div>
      </div>
    </section>
  )
}
