import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import ProjectsSection from "@/components/ProjectsSection"
import SoftwareProjectsSection from "@/components/SoftwareProjectsSection"
import RecentUpdatesSection from "@/components/RecentUpdatesSection"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />

        {/* Research projects -- inside the hero container flow */}
        <div className="container mx-auto px-5 sm:px-6">
          <ProjectsSection />
        </div>

        <SoftwareProjectsSection />
        <RecentUpdatesSection />
      </main>
      <Footer />
    </div>
  )
}
