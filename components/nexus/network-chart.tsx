const W = 600
const H = 200

export function NetworkChart({ data }: { data: number[] }) {
  const step = W / (data.length - 1)
  const points = data.map((v, i) => [i * step, H - (v / 100) * H] as const)
  const line = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${W},${H} L0,${H} Z`
  const [lastX, lastY] = points[points.length - 1]
  const avg = Math.round(data.reduce((a, b) => a + b, 0) / data.length)

  return (
    <figure className="flex flex-col gap-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`Simulated network activity chart. Average ${avg} Mbps over the last ${data.length} samples.`}
        className="h-48 w-full md:h-56"
      >
        <defs>
          <linearGradient id="net-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--border)" strokeDasharray="4 6" />
        ))}
        <path d={area} fill="url(#net-fill)" />
        <path d={line} fill="none" stroke="var(--primary)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <circle cx={lastX} cy={lastY} r="4" fill="var(--primary)" />
      </svg>
      <figcaption className="flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>-60s</span>
        <span>avg {avg} Mbps · simulated</span>
        <span>now</span>
      </figcaption>
    </figure>
  )
}
