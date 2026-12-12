import { BookOpen, FlaskConical, Eye, Wrench } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const goals = [
  {
    icon: BookOpen,
    title: 'Foundational knowledge',
    body: 'Introduce core security concepts in plain language so beginners can build a solid mental model.',
  },
  {
    icon: FlaskConical,
    title: 'Hands-on practice',
    body: 'Learn by doing inside simulated environments where mistakes are safe and every step is a lesson.',
  },
  {
    icon: Eye,
    title: 'Monitoring mindset',
    body: 'Practice reading uptime, health signals, alerts, and logs to recognize what normal and abnormal look like.',
  },
  {
    icon: Wrench,
    title: 'Practical maintenance',
    body: 'Develop habits for keeping websites updated, backed up, and configured with security in mind.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <SectionHeading id="about-title" eyebrow="About Nexus" title="A training ground for practical security skills.">
          <p>
            Nexus is a personal cybersecurity and web development training project. It is designed to help beginners
            develop practical skills in website maintenance, security awareness, system monitoring, and threat
            detection.
          </p>
          <p className="mt-4">
            Everything here is educational. The environments, dashboards, and data are simulated so learners can
            explore how security work feels without touching real systems.
          </p>
        </SectionHeading>

        <ul className="grid gap-4 sm:grid-cols-2">
          {goals.map((goal, i) => (
            <li key={goal.title}>
              <Reveal delay={i * 90} className="h-full">
                <div className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary transition-transform group-hover:scale-110">
                    <goal.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-medium text-foreground">{goal.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{goal.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
