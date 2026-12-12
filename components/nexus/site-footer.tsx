import { ArrowUp } from 'lucide-react'
import { Logo } from './logo'
import { navLinks } from './nav-links'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-sm font-medium text-foreground">Nexus Cybersecurity Lab</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Created by Marc Hernandez.
            <br />
            Educational project. All dashboard data is simulated.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#home"
          className="inline-flex items-center gap-2 self-start rounded-lg border border-input px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  )
}
