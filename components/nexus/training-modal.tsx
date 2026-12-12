'use client'

import type { Ref } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import type { TrainingModule } from './training-data'

export function TrainingModal({ ref, module }: { ref: Ref<HTMLDialogElement>; module: TrainingModule | null }) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="module-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-[0_24px_80px_-20px_rgba(34,211,238,0.35)] open:animate-in open:fade-in open:zoom-in-95"
    >
      {module && (
        <div className="flex flex-col gap-6 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                <module.icon className="size-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs text-primary">
                  {module.code} · {module.level}
                </p>
                <h3 id="module-title" className="text-balance text-xl font-semibold text-foreground md:text-2xl">
                  {module.title}
                </h3>
              </div>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close module"
                className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </form>
          </div>

          <p className="text-pretty leading-relaxed text-muted-foreground">{module.explanation}</p>

          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">Learning objectives</h4>
            <ul className="flex flex-col gap-3">
              {module.objectives.map((obj) => (
                <li key={obj} className="flex gap-3 text-sm leading-relaxed text-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          <form method="dialog" className="flex justify-end border-t border-border pt-5">
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Got it
            </button>
          </form>
        </div>
      )}
    </dialog>
  )
}
