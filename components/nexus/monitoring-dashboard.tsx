'use client'

import { useEffect, useState } from 'react'
import { Activity, AlertTriangle, Cpu, FlaskConical, Pause, Play, Server } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { NetworkChart } from './network-chart'
import { ActivityLog, type LogEntry } from './activity-log'

const POINTS = 40

function seeded(i: number) {
  return 45 + Math.sin(i / 3) * 18 + Math.cos(i / 1.7) * 9
}

const initialSeries = Array.from({ length: POINTS }, (_, i) => seeded(i))

const logTemplates: Omit<LogEntry, 'id' | 'time'>[] = [
  { level: 'info', message: 'Scheduled backup completed on sim-web-01' },
  { level: 'info', message: 'TLS certificate check passed for demo.nexus.lab' },
  { level: 'warn', message: '5 failed login attempts from 10.0.4.23 (simulated)' },
  { level: 'info', message: 'Firewall rule set reloaded on sim-gw-01' },
  { level: 'alert', message: 'Unusual outbound traffic spike flagged on sim-db-02' },
  { level: 'info', message: 'Dependency scan finished: 0 critical findings' },
  { level: 'warn', message: 'Disk usage at 82% on sim-log-01' },
  { level: 'info', message: 'User "trainee" session started' },
]

const initialLogs: LogEntry[] = logTemplates.slice(0, 6).map((t, i) => ({
  ...t,
  id: i,
  time: `14:${String(32 - i * 3).padStart(2, '0')}:0${i}`,
}))

function timestamp() {
  return new Date().toLocaleTimeString('en-US', { hour12: false })
}

export function MonitoringDashboard() {
  const [running, setRunning] = useState(true)
  const [series, setSeries] = useState(initialSeries)
  const [logs, setLogs] = useState(initialLogs)
  const [health, setHealth] = useState({ cpu: 34, memory: 58, disk: 71 })

  useEffect(() => {
    if (!running || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let tick = POINTS
    const interval = setInterval(() => {
      tick++
      setSeries((prev) => [...prev.slice(1), Math.max(8, Math.min(95, seeded(tick) + (Math.random() - 0.5) * 16))])
      setHealth((h) => ({
        cpu: clamp(h.cpu + (Math.random() - 0.5) * 8, 12, 88),
        memory: clamp(h.memory + (Math.random() - 0.5) * 4, 40, 80),
        disk: h.disk,
      }))
      if (tick % 3 === 0) {
        const t = logTemplates[Math.floor(Math.random() * logTemplates.length)]
        setLogs((prev) => [{ ...t, id: tick, time: timestamp() }, ...prev].slice(0, 8))
      }
    }, 1500)
    return () => clearInterval(interval)
  }, [running])

  const alertCount = logs.filter((l) => l.level !== 'info').length
  const current = Math.round(series[series.length - 1])

  return (
    <section id="monitoring" aria-labelledby="monitoring-title" className="relative py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="monitoring-title" eyebrow="Security Monitoring" title="Simulated monitoring dashboard.">
            <p>
              A demonstration of what a monitoring view looks like. All values below are randomly generated for
              training purposes and do not represent real systems.
            </p>
          </SectionHeading>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-pressed={!running}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-input bg-card px-4 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary md:self-auto"
          >
            {running ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            {running ? 'Pause simulation' : 'Resume simulation'}
          </button>
        </div>

        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_0_80px_-30px_rgba(34,211,238,0.4)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/60 px-5 py-3">
              <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                <span className={running ? 'pulse-dot size-2 rounded-full bg-primary' : 'size-2 rounded-full bg-muted-foreground'} aria-hidden="true" />
                nexus://lab/monitor
              </div>
              <span
                role="note"
                className="inline-flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-warning"
              >
                <FlaskConical className="size-3.5" aria-hidden="true" />
                Simulated data · Demo only
              </span>
            </div>

            <div className="grid gap-px bg-border md:grid-cols-3">
              <StatTile icon={Server} label="Website uptime" value="99.94%" sub="Simulated · last 30 days">
                <div className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 30 }, (_, i) => (
                    <span key={i} className={`h-6 flex-1 rounded-sm ${i === 17 ? 'bg-warning' : 'bg-primary/70'}`} />
                  ))}
                </div>
              </StatTile>

              <StatTile icon={Cpu} label="System health" value="Healthy" sub="Simulated host metrics">
                <div className="flex flex-col gap-2">
                  <Meter label="CPU" value={health.cpu} />
                  <Meter label="Memory" value={health.memory} />
                  <Meter label="Disk" value={health.disk} />
                </div>
              </StatTile>

              <StatTile
                icon={AlertTriangle}
                label="Security alerts"
                value={String(alertCount)}
                sub="Simulated · in recent log window"
                tone="warning"
              >
                <div className="flex gap-2 font-mono text-xs">
                  <Badge className="border-destructive/40 text-destructive">
                    {logs.filter((l) => l.level === 'alert').length} high
                  </Badge>
                  <Badge className="border-warning/40 text-warning">
                    {logs.filter((l) => l.level === 'warn').length} medium
                  </Badge>
                </div>
              </StatTile>
            </div>

            <div className="grid gap-px border-t border-border bg-border lg:grid-cols-[1.6fr_1fr]">
              <div className="flex flex-col gap-4 bg-card p-5">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Activity className="size-4 text-primary" aria-hidden="true" />
                    Network activity
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    <span className="text-lg text-primary">{current}</span> Mbps (simulated)
                  </p>
                </div>
                <NetworkChart data={series} />
              </div>
              <ActivityLog logs={logs} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function StatTile({
  icon: Icon,
  label,
  value,
  sub,
  tone = 'primary',
  children,
}: {
  icon: typeof Server
  label: string
  value: string
  sub: string
  tone?: 'primary' | 'warning'
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm text-muted-foreground">{label}</h3>
        <Icon className={`size-4 ${tone === 'warning' ? 'text-warning' : 'text-primary'}`} aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-3xl font-semibold tracking-tight text-foreground">{value}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{sub}</p>
      </div>
      <div className="mt-auto">{children}</div>
    </div>
  )
}

function Meter({ label, value }: { label: string; value: number }) {
  const v = Math.round(value)
  return (
    <div className="flex items-center gap-3 font-mono text-xs">
      <span className="w-14 text-muted-foreground">{label}</span>
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary"
        role="meter"
        aria-label={`${label} usage (simulated)`}
        aria-valuenow={v}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ${v > 80 ? 'bg-warning' : 'bg-primary'}`}
          style={{ width: `${v}%` }}
        />
      </div>
      <span className="w-9 text-right text-foreground">{v}%</span>
    </div>
  )
}

function Badge({ className, children }: { className: string; children: React.ReactNode }) {
  return <span className={`rounded-md border px-2 py-1 ${className}`}>{children}</span>
}
