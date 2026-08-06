import Link from "next/link"
import { updates } from "@/lib/data"

export default function RecentUpdatesSection() {
  return (
    <section id="updates" className="py-12 sm:py-16 scroll-mt-20">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="border-t border-border pt-8 sm:pt-10">
          <div className="mb-8 flex items-end justify-between sm:mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Timeline</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Recent Updates
              </h2>
            </div>
            <Link
              href="/updates"
              className="group inline-flex items-center gap-1.5 text-sm text-primary transition-colors hover:text-primary/80"
            >
              More updates
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </div>

          <div className="flex flex-col">
            {updates.map((update) => (
              <div
                key={update.id}
                className="group border-t border-border py-4 transition-colors hover:bg-secondary/40 sm:rounded-md sm:px-4 sm:py-5"
              >
                {/* Mobile: stacked layout */}
                <div className="flex flex-col gap-2 sm:hidden">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">
                      {update.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {update.category}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">
                    {update.description}
                  </p>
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
        </div>
      </div>
    </section>
  )
}
