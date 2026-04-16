import Link from "next/link"

interface Update {
  id: number
  date: string
  description: string
  category: string
}

const updates: Update[] = [
  {
    id: 1,
    date: "August 2022",
    description:
      "Designed and taught Artificial Intelligence summer course at Brown University",
    category: "Career",
  },
  {
    id: 2,
    date: "August 2021",
    description:
      "Started CS Ph.D at Brown University advised by Prof. George Konidaris (The Intelligent Robot Lab)",
    category: "Career",
  },
  {
    id: 3,
    date: "August 2020",
    description: "Joined Nokwary as Principal Machine Learning Engineer",
    category: "Career",
  },
]

export default function RecentUpdatesSection() {
  return (
    <section id="updates" className="py-12 sm:py-16">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="border-t border-border pt-8 sm:pt-10">
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <h2 className="text-base font-semibold text-foreground sm:text-lg">
              Recent Updates
            </h2>
            <Link
              href="/updates"
              className="text-sm text-primary transition-colors hover:text-primary/80"
            >
              {"more updates >"}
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
                    <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary">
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
                  <div className="text-sm leading-relaxed text-foreground sm:col-span-8">
                    {update.description}
                  </div>
                  <div className="sm:col-span-2 sm:text-right">
                    <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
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
