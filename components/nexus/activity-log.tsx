import { cn } from '@/lib/utils'

export type LogEntry = {
  id: number
  time: string
  level: 'info' | 'warn' | 'alert'
  message: string
}

const levelStyles: Record<LogEntry['level'], string> = {
  info: 'text-primary',
  warn: 'text-warning',
  alert: 'text-destructive',
}

export function ActivityLog({ logs }: { logs: LogEntry[] }) {
  return (
    <div className="flex flex-col gap-4 bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">Recent activity logs</h3>
        <span className="font-mono text-[11px] text-muted-foreground">simulated</span>
      </div>
      <ol aria-live="off" className="flex max-h-64 flex-col gap-2 overflow-hidden font-mono text-xs">
        {logs.map((log) => (
          <li
            key={log.id}
            className="animate-in fade-in slide-in-from-top-1 flex gap-3 rounded-md border border-transparent px-2 py-1.5 transition-colors duration-500 hover:border-border hover:bg-secondary"
          >
            <span className="shrink-0 text-muted-foreground">{log.time}</span>
            <span className={cn('w-10 shrink-0 uppercase', levelStyles[log.level])}>{log.level}</span>
            <span className="min-w-0 truncate text-foreground" title={log.message}>
              {log.message}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
