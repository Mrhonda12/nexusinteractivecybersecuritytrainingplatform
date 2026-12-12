'use client'

import { useEffect, useRef, useState } from 'react'
import { Activity, FileSearch, Swords, Sparkles, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

const plannedFeatures = [
  {
    icon: Activity,
    title: 'Real-time Website Uptime Monitoring',
    body: 'Live checks against real endpoints with response times, outage history, and alerts, replacing the simulated uptime view.',
  },
  {
    icon: FileSearch,
    title: 'Security Log Analysis',
    body: 'Upload or stream server logs and learn to spot failed logins, suspicious requests, and other patterns worth investigating.',
  },
  {
    icon: Swords,
    title: 'Interactive Cybersecurity Training Scenarios',
    body: 'Guided, step-by-step exercises where learners respond to realistic incidents inside a safe sandbox.',
  },
  {
    icon: Sparkles,
    title: 'AI-Assisted Security Recommendations',
    body: 'Plain-language suggestions for hardening a website, explaining the reasoning behind each recommendation.',
  },
]

const STEP_DELAY_MS = 320

export function RoadmapTimeline() {
  const listRef = useRef<HTMLOListElement>(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <ol ref={listRef} data-drawn={drawn} className="timeline relative flex flex-col gap-10 md:gap-14">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-border md:left-1/2"
      >
        <span className="timeline-fill absolute inset-0 bg-primary shadow-[0_0_12px_var(--color-primary)]" />
      </span>

      {plannedFeatures.map((feature, i) => {
        const isLeft = i % 2 === 0
        const delay = { transitionDelay: `${250 + i * STEP_DELAY_MS}ms` }
        return (
          <li key={feature.title} className="relative grid grid-cols-[2rem_1fr] gap-x-5 md:grid-cols-[1fr_3rem_1fr] md:gap-x-8">
            <span
              aria-hidden="true"
              style={delay}
              className="timeline-node relative z-10 col-start-1 row-start-1 mt-6 flex size-8 items-center justify-center justify-self-center rounded-full border border-primary/60 bg-background md:col-start-2"
            >
              <span className="size-2.5 rounded-full bg-primary" />
            </span>

            <article
              style={delay}
              className={cn(
                'timeline-card group col-start-2 row-start-1 flex flex-col gap-4 rounded-xl border border-border bg-card/70 p-6 transition-colors hover:border-primary/50',
                isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-3',
                isLeft ? 'timeline-card-left' : 'timeline-card-right',
              )}
            >
              <div className={cn('flex items-center justify-between gap-3', isLeft && 'md:flex-row-reverse')}>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-transform group-hover:scale-110">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-warning">
                  <Clock className="size-3" aria-hidden="true" />
                  Planned
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Phase {i + 1}</p>
                <h3 className="text-pretty text-lg font-medium text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </div>
            </article>
          </li>
        )
      })}
    </ol>
  )
}
