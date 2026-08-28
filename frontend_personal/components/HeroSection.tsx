import { Github, Library, Linkedin, Mail, Youtube } from "lucide-react"
import AnimatedBackground from "./AnimatedBackground"

const socials = [
  { icon: Github, href: "https://github.com/ValentineEssuman", label: "GitHub" },
  { icon: Library, href: "https://huggingface.co/ValentineEssuman", label: "Hugging Face" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/justicevessuman", label: "LinkedIn" },
  { icon: Youtube, href: "https://www.youtube.com/@justicevessuman", label: "YouTube" },
  { icon: Mail, href: "mailto:jusvaless@gmail.com", label: "Email" },

]

export default function HeroSection() {
  return (
    <section id="about" className="relative min-h-[90vh] overflow-hidden py-16 scroll-mt-20 sm:py-20 lg:py-28">
      {/* Animated particle canvas */}
      <AnimatedBackground />

      {/* Subtle radial glow behind content */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <div className="h-[500px] w-[500px] rounded-full bg-primary/[0.04] blur-[100px] sm:h-[700px] sm:w-[700px]" />
      </div>

      <div className="container relative z-10 mx-auto px-5 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-20">
          {/* Left column -- sticky side nav + socials */}
          <div className="flex flex-col gap-6 sm:gap-8 lg:sticky lg:top-28 lg:w-64 lg:shrink-0">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Justice Valentine Essuman
              </h1>
              <p className="mt-2 text-base font-medium text-primary">
                System Integration(SW&HW) | Robotics Engineer | Data-Driven Models Researcher
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                I build thoughtful software and explore ideas at the intersection of AI and design.
              </p>
            </div>

            {/* Side navigation links -- desktop only */}
            <nav className="hidden flex-col gap-4 lg:flex" aria-label="Section navigation">
              {["ABOUT", "PROJECTS", "UPDATES"].map((section) => (
                <a
                  key={section}
                  href={`#${section.toLowerCase()}`}
                  className="group flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
                >
                  <span className="h-px w-8 bg-muted-foreground transition-all group-hover:w-12 group-hover:bg-primary" />
                  {section}
                </a>
              ))}
            </nav>

            {/* Social icons */}
            <div className="flex items-center gap-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  aria-label={s.label}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right column -- about text */}
          <div className="max-w-2xl flex-1">
            <p className="text-pretty text-base leading-relaxed text-foreground sm:text-lg">
              {"Adventurer, a controls and dynamical systems PhD student at Virginia Tech, and he is advised by Dr. Leonard Smith and Dr. Hamed at Bradley ECE. Originally a System Integration Engineer (SW & HW) working to improve the synergy between hardware and software systems through firmware engineering, hardware integration, and data for diagnostics and control."}
            </p>
            <p className="mt-5 text-pretty text-base leading-relaxed text-foreground sm:mt-6 sm:text-lg">
              {"Currently, I'm a Research Assistant at "}
              <strong className="font-semibold text-foreground">Virginia Tech</strong>
              {", specialising in data-driven control and dynamical systems, discovering governing equations of dynamical systems to be leveraged for control and forecasting"}
            </p>
            <p className="mt-5 text-pretty text-base leading-relaxed text-foreground sm:mt-6 sm:text-lg">
              {"Prior to my PhD, I've contributed to hardware and software development at Morgan Stanley, Turntabl, and The Automation Group Ghana, from "}
              <strong className="font-semibold text-foreground">research labs</strong>
              {" and "}
              <strong className="font-semibold text-foreground">start-ups</strong>
              {" to "}
              <strong className="font-semibold text-foreground">large enterprises</strong>
              {". I also designed and taught an AI summer course, guiding learners through building intelligent systems."}
            </p>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              {"In my spare time, I'm usually reading, contributing to open-source, or exploring new ideas in robotics and computer vision."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
