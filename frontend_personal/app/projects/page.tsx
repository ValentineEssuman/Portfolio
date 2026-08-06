import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ProjectCard from "@/components/ProjectCard"
import SoftwareProjectCard from "@/components/SoftwareProjectCard"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import { researchProjects, softwareProjects } from "@/lib/data"

export const metadata: Metadata = {
  title: "All Projects | Justice Essuman",
  description: "A complete list of research and software development projects.",
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-5 py-16 sm:px-6">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <p className="font-mono text-xs uppercase tracking-widest text-primary">Research</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
          Research Projects
        </h1>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {researchProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <p className="mt-16 font-mono text-xs uppercase tracking-widest text-primary">
          Engineering
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
          Software Development Projects
        </h1>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {softwareProjects.map((project) => (
            <SoftwareProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
