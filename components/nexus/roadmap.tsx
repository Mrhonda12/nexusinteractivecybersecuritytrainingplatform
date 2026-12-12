import { Clock } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { RoadmapTimeline } from './roadmap-timeline'

export function Roadmap() {
  return (
    <section id="roadmap" aria-labelledby="roadmap-title" className="relative py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5">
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

        <RoadmapTimeline />
      </div>
    </section>
  )
}
