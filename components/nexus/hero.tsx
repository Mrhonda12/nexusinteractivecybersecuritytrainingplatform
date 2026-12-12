import { ArrowRight, LayoutDashboard, ShieldCheck } from 'lucide-react'
import { NetworkBackground } from './network-background'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-center overflow-hidden border-b border-border"
    >
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <NetworkBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 pb-20 pt-32">
        <p className="animate-in fade-in slide-in-from-bottom-4 flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur duration-700">
          <span className="pulse-dot size-2 rounded-full bg-primary" aria-hidden="true" />
          Nexus Cybersecurity Lab · Educational Project
        </p>

        <h1
          id="hero-title"
          className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-foreground delay-150 duration-700 sm:text-7xl lg:text-8xl"
        >
          Learn. Monitor. <span className="text-primary">Protect.</span>
        </h1>

        <p className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground delay-300 duration-700 md:text-xl">
          Building practical cybersecurity skills through hands-on learning and simulated environments.
        </p>

        <div className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both flex flex-col gap-3 delay-500 duration-700 sm:flex-row">
          <a
            href="#training"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground shadow-[0_0_32px_-4px_rgba(34,211,238,0.6)] transition-all hover:shadow-[0_0_48px_-2px_rgba(34,211,238,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Explore Training
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a
            href="#monitoring"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-card/60 px-6 py-3 font-medium text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <LayoutDashboard className="size-4" aria-hidden="true" />
            View Dashboard
          </a>
        </div>

        <dl className="animate-in fade-in fill-mode-both mt-8 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-border pt-6 font-mono text-xs delay-700 duration-1000">
          {[
            ['Modules', '6 core topics'],
            ['Environment', 'Simulated'],
            ['Focus', 'Beginners'],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="uppercase tracking-widest text-muted-foreground">{label}</dt>
              <dd className="flex items-center gap-1.5 text-sm text-foreground">
                <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
