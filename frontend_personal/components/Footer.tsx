import { Github, Linkedin, Mail } from "lucide-react"

const links = [
  { icon: Github, href: "https://github.com/ValentineEssuman", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/justicevessuman", label: "LinkedIn" },
  { icon: Mail, href: "mailto:jusvaless@gmail.com", label: "Email" },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-6">
        <p className="text-xs text-muted-foreground">
          {`\u00A9 ${year} Justice Valentine Essuman. Built with Next.js & Django.`}
        </p>
        <div className="flex items-center gap-5">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <l.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
