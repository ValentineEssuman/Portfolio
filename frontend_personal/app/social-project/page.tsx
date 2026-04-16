import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Social Project | Your Name",
  description: "Community impact and social projects.",
}

export default function SocialProjectPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-6 py-16">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Social Project
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
          This page will showcase your social impact projects and community
          involvement.  Data will be fetched from{" "}
          <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">
            /api/social-projects/
          </code>.
        </p>
      </main>
      <Footer />
    </div>
  )
}
