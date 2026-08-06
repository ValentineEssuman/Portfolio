import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Social Project | Justice Essuman",
  description: "Community impact and social projects.",
}

export default function SocialProjectPage() {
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

        <p className="font-mono text-xs uppercase tracking-widest text-primary">Community</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">Social Project</h1>

        <div className="mt-10 max-w-lg border-t border-border pt-8">
          <p className="text-sm leading-relaxed text-muted-foreground">
            This page will showcase community impact and social projects. Check back soon.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
