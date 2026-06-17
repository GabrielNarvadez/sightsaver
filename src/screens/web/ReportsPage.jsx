import { useMemo } from 'react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Donut } from '../../components/Donut'
import { LineChart } from '../../components/LineChart'
import { useApp } from '../../lib/AppState'
import { tempTrend } from '../../lib/demoData'

export default function ReportsPage() {
  const { workers, alerts } = useApp()

  const stats = useMemo(() => {
    const total = workers.length
    const safe = workers.filter(w => w.status === 'safe').length
    const warn = workers.filter(w => w.status === 'warning').length
    const crit = workers.filter(w => w.status === 'critical').length
    const off = workers.filter(w => w.status === 'offline').length
    const open = alerts.filter(a => !a.acknowledged && !a.dismissed).length
    const ack  = alerts.filter(a => a.acknowledged).length
    return { total, safe, warn, crit, off, open, ack, alertsTotal: alerts.length }
  }, [workers, alerts])

  return (
    <DashboardLayout title="Reports" subtitle="Aggregate health and incident summary">
      <div className="grid grid-cols-4 gap-4">
        <Card title="Total Workers" value={stats.total} />
        <Card title="Open Alerts" value={stats.open} tone="red" />
        <Card title="Acknowledged" value={stats.ack} tone="blue" />
        <Card title="Total Alerts (lifetime)" value={stats.alertsTotal} />
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-5 bg-neutral-800/60 border border-white/5 rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-3">Worker Status Mix</h3>
          <div className="flex items-center gap-4">
            <Donut
              size={160}
              stroke={20}
              segments={[
                { value: stats.safe, color: '#22c55e' },
                { value: stats.warn, color: '#eab308' },
                { value: stats.crit, color: '#ef4444' },
                { value: stats.off,  color: '#6b7280' }
              ]}
              trackColor="#1f2937"
            />
            <div className="text-xs space-y-2">
              <Legend color="#22c55e" label="Safe" value={stats.safe} />
              <Legend color="#eab308" label="Warning" value={stats.warn} />
              <Legend color="#ef4444" label="Critical" value={stats.crit} />
              <Legend color="#6b7280" label="Offline" value={stats.off} />
            </div>
          </div>
        </div>

        <div className="col-span-7 bg-neutral-800/60 border border-white/5 rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-3">Temperature trend (24h)</h3>
          <LineChart data={tempTrend} highlightIdx={3} />
        </div>
      </div>

      <div className="bg-neutral-800/60 border border-white/5 rounded-xl p-4">
        <h3 className="text-sm font-semibold mb-3">Note</h3>
        <p className="text-sm text-white/70">Reports are computed live from the workers and alerts you've added or modified. Reset demo data in Settings to start fresh.</p>
      </div>
    </DashboardLayout>
  )
}

function Card({ title, value, tone }) {
  const tones = {
    red: 'text-red-400',
    blue: 'text-blue-300',
    default: 'text-white'
  }
  return (
    <div className="bg-neutral-800/60 border border-white/5 rounded-xl p-4">
      <div className="text-xs text-white/60">{title}</div>
      <div className={`text-3xl font-extrabold mt-1 ${tones[tone] || tones.default}`}>{value}</div>
    </div>
  )
}

function Legend({ color, label, value }) {
  return (
    <div className="flex items-center justify-between gap-6">
      <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: color }} />{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}
