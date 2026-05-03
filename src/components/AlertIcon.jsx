import { AlertTriangle, Thermometer, Wind, CheckCircle2 } from 'lucide-react'

const map = {
  impact: { icon: AlertTriangle, fg: 'text-red-600', bg: 'bg-red-100' },
  temperature: { icon: Thermometer, fg: 'text-yellow-700', bg: 'bg-yellow-100' },
  gas: { icon: Wind, fg: 'text-yellow-700', bg: 'bg-yellow-100' },
  ok: { icon: CheckCircle2, fg: 'text-green-600', bg: 'bg-green-100' }
}

export function AlertIcon({ type, size = 'md' }) {
  const cfg = map[type] || map.ok
  const Icon = cfg.icon
  const dim = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10'
  const ic = size === 'sm' ? 16 : 20
  return (
    <span className={`inline-flex items-center justify-center rounded-lg ${cfg.bg} ${dim}`}>
      <Icon size={ic} className={cfg.fg} />
    </span>
  )
}
