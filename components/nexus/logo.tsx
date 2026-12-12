import { Hexagon } from 'lucide-react'

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span className="relative flex size-8 items-center justify-center">
        <Hexagon className="size-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
        <span className="absolute size-2 rounded-full bg-primary" aria-hidden="true" />
      </span>
      <span className="font-mono text-lg font-semibold tracking-[0.3em] text-foreground">NEXUS</span>
    </span>
  )
}
