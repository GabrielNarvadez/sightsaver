// Simple SVG line chart for the temperature trend.
export function LineChart({ data, width = 480, height = 160, color = '#fbbf24', highlightIdx = 3 }) {
  const padX = 32, padY = 18
  const xs = data.map((_, i) => padX + (i * (width - padX * 2)) / (data.length - 1))
  const min = Math.min(...data.map(d => d.v)) - 2
  const max = Math.max(...data.map(d => d.v)) + 2
  const ys = data.map(d => padY + ((max - d.v) / (max - min)) * (height - padY * 2))

  const path = data.map((_, i) => `${i === 0 ? 'M' : 'L'} ${xs[i]} ${ys[i]}`).join(' ')
  const area = `${path} L ${xs[xs.length - 1]} ${height - padY} L ${xs[0]} ${height - padY} Z`

  const yTicks = [10, 20, 30, 40]

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} className="overflow-visible">
      {yTicks.map((t, i) => {
        const y = padY + ((max - t) / (max - min)) * (height - padY * 2)
        return (
          <g key={i}>
            <line x1={padX} x2={width - padX} y1={y} y2={y} stroke="#f3f4f6" strokeDasharray="3 3" />
            <text x={padX - 8} y={y + 3} textAnchor="end" className="fill-neutral-400" style={{ fontSize: 10 }}>{t}</text>
          </g>
        )
      })}
      <defs>
        <linearGradient id="tempArea" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#tempArea)" />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {data.map((d, i) => (
        <circle key={i} cx={xs[i]} cy={ys[i]} r={i === highlightIdx ? 4 : 3} fill={color} stroke="white" strokeWidth="2" />
      ))}
      {data.map((d, i) => (
        <text key={i} x={xs[i]} y={height - 4} textAnchor="middle" className="fill-neutral-400" style={{ fontSize: 10 }}>{d.t}</text>
      ))}
      {highlightIdx != null && data[highlightIdx] && (
        <g>
          <rect x={xs[highlightIdx] - 36} y={ys[highlightIdx] - 38} width="72" height="28" rx="6" fill="#0a0a0a" />
          <text x={xs[highlightIdx]} y={ys[highlightIdx] - 24} textAnchor="middle" className="fill-white" style={{ fontSize: 9 }}>{data[highlightIdx].t} AM</text>
          <text x={xs[highlightIdx]} y={ys[highlightIdx] - 13} textAnchor="middle" className="fill-helmet font-semibold" style={{ fontSize: 10 }}>{data[highlightIdx].v.toFixed(1)} °C</text>
        </g>
      )}
    </svg>
  )
}
