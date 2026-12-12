import { Activity, FileSearch, Swords, Sparkles, Clock } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const plannedFeatures = [
  {
    icon: Activity,
    title: 'Real-time website uptime monitoring',
    body: 'Live checks against real endpoints with response times, outage history, and alerts, replacing the simulated uptime view.',
  },
  {
    icon: FileSearch,
    title: 'Security log analysis',
    body: 'Upload or stream server logs and learn to spot failed logins, suspicious requests, and other patterns worth investigating.',
  },
  {
    icon: Swords,
    title: 'Interactive cybersecurity training scenarios',
    body: 'Guided, step-by-step exercises where learners respond to realistic incidents inside a safe sandbox.',
  },
  {
    icon: Sparkles,
    title: 'AI-assisted security recommendations',
    body: 'Plain-language suggestions for hardening a website, explaining the reasoning behind each recommendation.',
  },
]

export function Roadmap() {
  return (
    <section id="roadmap" aria-labelledby="roadmap-title" className="relative py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="roadmap-title" eyebrow="Development Roadmap" title="What is coming next.">
            <p>
              Nexus is still growing. The features below are planned for future development and are not available yet.
            </p>
          </SectionHeading>
          <Reveal>
            <span
              role="note"
              className="inline-flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-warning"
            >
              <Clock className="size-3.5" aria-hidden="true" />
              Planned · Not yet available
            </span>
          </Reveal>
        </div>

        <ol className="relative flex flex-col gap-6 border-l border-dashed border-border pl-8 md:pl-10">
          {plannedFeatures.map((feature, i) => (
            <li key={feature.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-7 flex size-4 -translate-x-1/2 items-center justify-center rounded-full border border-warning/60 bg-background md:-left-10"
              >
                <span className="size-1.5 rounded-full bg-warning" />
              </span>
              <Reveal delay={i * 90}>
                <article className="group flex flex-col gap-4 rounded-xl border border-dashed border-border bg-card/60 p-6 transition-colors hover:border-primary/50 md:flex-row md:items-start md:gap-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-transform group-hover:scale-110">
                    <feature.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-medium text-foreground">{feature.title}</h3>
                      <span className="rounded-full border border-warning/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-warning">
                        Planned
                      </span>
                    </div>
                    <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
