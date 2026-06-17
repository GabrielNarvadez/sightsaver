// Multi-segment donut chart (SVG, no chart lib).
export function Donut({ size = 160, stroke = 18, segments = [], centerTop, centerBottom, trackColor = '#f3f4f6' }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const total = segments.reduce((s, x) => s + x.value, 0) || 1
  let acc = 0

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
      {segments.map((seg, i) => {
        const len = (seg.value / total) * c
        const dash = `${len} ${c - len}`
        const offset = -((acc / total) * c)
        acc += seg.value
        return (
          <circle key={i} cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={seg.color} strokeWidth={stroke}
            strokeDasharray={dash} strokeDashoffset={offset} strokeLinecap="butt" />
        )
      })}
      {(centerTop || centerBottom) && (
        <g className="rotate-90 origin-center" style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}>
          {centerTop && <text x="50%" y="46%" textAnchor="middle" className="fill-neutral-900 font-extrabold" style={{ fontSize: size * 0.18 }}>{centerTop}</text>}
          {centerBottom && <text x="50%" y="62%" textAnchor="middle" className="fill-neutral-500" style={{ fontSize: size * 0.085 }}>{centerBottom}</text>}
        </g>
      )}
    </svg>
  )
}
