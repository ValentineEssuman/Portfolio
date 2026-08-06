import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import { updates } from "@/lib/data"

export const metadata: Metadata = {
  title: "Updates | Justice Essuman",
  description: "Timeline of career milestones and recent updates.",
}

export default function UpdatesPage() {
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

        <p className="font-mono text-xs uppercase tracking-widest text-primary">Timeline</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">All Updates</h1>

        <div className="mt-8 flex flex-col">
          {updates.map((update) => (
            <div
              key={update.id}
              className="group border-t border-border py-4 transition-colors hover:bg-secondary/40 sm:rounded-md sm:px-4 sm:py-5"
            >
              {/* Mobile: stacked layout */}
              <div className="flex flex-col gap-2 sm:hidden">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">{update.date}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    {update.category}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-foreground">{update.description}</p>
              </div>

              {/* Desktop: grid layout */}
              <div className="hidden sm:grid sm:grid-cols-12 sm:items-center sm:gap-4">
                <div className="font-mono text-sm text-muted-foreground sm:col-span-2">
                  {update.date}
                </div>
                <div className="text-sm leading-relaxed text-foreground sm:col-span-7">
                  {update.description}
                </div>
                <div className="sm:col-span-3 sm:text-right">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    {update.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
