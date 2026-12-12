import { SiteHeader } from '@/components/nexus/site-header'
import { Hero } from '@/components/nexus/hero'
import { About } from '@/components/nexus/about'
import { Training } from '@/components/nexus/training'
import { Quiz } from '@/components/nexus/quiz'
import { MonitoringDashboard } from '@/components/nexus/monitoring-dashboard'
import { Roadmap } from '@/components/nexus/roadmap'
import { Creator } from '@/components/nexus/creator'
import { SiteFooter } from '@/components/nexus/site-footer'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Training />
        <Quiz />
        <MonitoringDashboard />
        <Creator />
        <Roadmap />
      </main>
      <SiteFooter />
    </>
  )
}
