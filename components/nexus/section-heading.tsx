import type { ReactNode } from 'react'
import { Reveal } from './reveal'

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  children?: ReactNode
}) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-4">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
        <span aria-hidden="true">{'// '}</span>
        {eyebrow}
      </p>
      <h2 id={id} className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {children && <div className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{children}</div>}
    </Reveal>
  )
}
