'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { TrainingModal } from './training-modal'
import { trainingModules, type TrainingModule } from './training-data'

export function Training() {
  const [selected, setSelected] = useState<TrainingModule | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openModule = (mod: TrainingModule) => {
    setSelected(mod)
    dialogRef.current?.showModal()
  }

  return (
    <section id="training" aria-labelledby="training-title" className="relative border-y border-border bg-card/30 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5">
        <SectionHeading id="training-title" eyebrow="Training Modules" title="Six modules. One security foundation.">
          <p>Select a module to view a short explanation and its learning objectives.</p>
        </SectionHeading>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainingModules.map((mod, i) => (
            <li key={mod.id}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <button
                  type="button"
                  onClick={() => openModule(mod)}
                  aria-haspopup="dialog"
                  className="group relative flex h-full w-full flex-col gap-5 overflow-hidden rounded-xl border border-border bg-card p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_12px_40px_-12px_rgba(34,211,238,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                  />
                  <span className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                      <mod.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{mod.code}</span>
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="text-lg font-medium text-foreground">{mod.title}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{mod.summary}</span>
                  </span>
                  <span className="mt-auto flex items-center justify-between border-t border-border pt-4 font-mono text-xs">
                    <span className="text-muted-foreground">{mod.level}</span>
                    <span className="flex items-center gap-1 text-primary">
                      Open module
                      <ArrowUpRight
                        className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <TrainingModal ref={dialogRef} module={selected} />
    </section>
  )
}
