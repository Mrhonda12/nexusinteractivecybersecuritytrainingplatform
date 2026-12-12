import { Award, Bot, Code2, GraduationCap, Globe, Shield } from 'lucide-react'
import { Reveal } from './reveal'

const interests = [
  { icon: Shield, label: 'Cybersecurity' },
  { icon: Bot, label: 'Artificial intelligence' },
  { icon: Code2, label: 'Software development' },
  { icon: Globe, label: 'Website maintenance' },
]

export function Creator() {
  return (
    <section id="creator" aria-labelledby="creator-title" className="relative border-t border-border bg-card/30 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="grid gap-10 rounded-2xl border border-border bg-card p-8 md:grid-cols-[auto_1fr] md:gap-14 md:p-12">
            <div className="flex flex-col items-start gap-4">
              <div
                aria-hidden="true"
                className="flex size-28 items-center justify-center rounded-2xl border border-primary/40 bg-secondary font-mono text-3xl font-semibold text-primary shadow-[0_0_40px_-10px_rgba(34,211,238,0.6)]"
              >
                MH
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                <span aria-hidden="true">{'// '}</span>About the Creator
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <h2 id="creator-title" className="text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                  Marc Hernandez
                </h2>
                <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                  Creator of Nexus Cybersecurity Lab, building hands-on resources for learning security fundamentals.
                </p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2">
                <li className="flex items-start gap-3 rounded-xl border border-border bg-secondary/50 p-4">
                  <GraduationCap className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-foreground">Computer Science student at Moorpark College</span>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-border bg-secondary/50 p-4">
                  <Award className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-foreground">
                    Google Cybersecurity Professional Certificate holder
                  </span>
                </li>
              </ul>

              <div className="flex flex-col gap-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Interests</h3>
                <ul className="flex flex-wrap gap-2">
                  {interests.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <item.icon className="size-4" aria-hidden="true" />
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
