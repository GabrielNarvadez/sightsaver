import { Link, useNavigate } from 'react-router-dom'
import { Users, ShieldCheck, AlertTriangle, OctagonAlert, CircleOff, BatteryCharging, Plus } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Donut } from '../../components/Donut'
import { LineChart } from '../../components/LineChart'
import { AlertIcon } from '../../components/AlertIcon'
import { StatusDot } from '../../components/StatusPill'
import { useLiveSensors } from '../../lib/useLiveSensors'
import { useApp } from '../../lib/AppState'
import { tempTrend, alertsByType } from '../../lib/demoData'
import { useState } from 'react'
import { WorkerForm } from '../../components/WorkerForm'

export default function WebSupervisor() {
  useLiveSensors()
  const navigate = useNavigate()
  const { workers, alerts, settings, session } = useApp()
  const [adding, setAdding] = useState(false)

  const visible = settings.selectedSiteId === 'all' ? workers : workers.filter(w => w.siteId === settings.selectedSiteId)
  const counts = visible.reduce((a, w) => { a[w.status] = (a[w.status] || 0) + 1; return a }, {})
  const total = visible.length || 1
  const safe = counts.safe || 0
  const warning = counts.warning || 0
  const critical = counts.critical || 0
  const offline = counts.offline || 0
  const recentAlerts = alerts.filter(a => !a.dismissed).slice(0, 4)

  const avgBattery = Math.round(visible.reduce((s, w) => s + w.sensors.batteryPct, 0) / total)

  return (
    <DashboardLayout
      title={`Good ${greeting()}, ${session.name?.split(' ')[0] || 'there'}!`}
      subtitle="Here's what's happening on your sites today."
      actions={
        <button
          onClick={() => setAdding(true)}
          className="bg-helmet hover:bg-yellow-400 text-neutral-900 font-semibold rounded-lg px-3 py-2 text-sm flex items-center gap-2"
        >
          <Plus size={14} /> Add Worker
        </button>
      }
    >
      {/* KPI cards — clickable */}
      <div className="grid grid-cols-5 gap-4">
        <KpiCard onClick={() => navigate('/workers')} icon={<Users size={18} className="text-white/70" />} label="Total Workers" value={visible.length} sub="On Site" tone="ink" />
        <KpiCard onClick={() => navigate('/workers?status=safe')} icon={<ShieldCheck size={18} className="text-green-400" />} label="Safe" value={safe} sub={`${pct(safe, total)}%`} tone="green" />
        <KpiCard onClick={() => navigate('/alerts?severity=warning')} icon={<AlertTriangle size={18} className="text-yellow-400" />} label="Warnings" value={warning} sub={`${pct(warning, total)}%`} tone="yellow" />
        <KpiCard onClick={() => navigate('/alerts?severity=critical')} icon={<OctagonAlert size={18} className="text-red-400" />} label="Critical Alerts" value={critical} sub={`${pct(critical, total)}%`} tone="red" />
        <KpiCard onClick={() => navigate('/devices')} icon={<CircleOff size={18} className="text-white/50" />} label="Offline" value={offline} sub={`${pct(offline, total)}%`} tone="ink" />
      </div>

      {/* Mid row */}
      <div className="grid grid-cols-12 gap-4">
        <Card className="col-span-5">
          <CardHeader title="Live Site Overview" />
          <SiteMap workers={visible.slice(0, 5)} onPinClick={(w) => navigate(`/workers/${w.id}`)} />
          <Legend />
        </Card>
        <Card className="col-span-4">
          <CardHeader title="Live Monitoring" link="View All" to="/monitoring" />
          <LiveTable workers={visible} />
          <Link to="/workers" className="text-blue-400 text-xs font-medium mt-3 inline-block">View All Workers</Link>
        </Card>
        <Card className="col-span-3">
          <CardHeader title="Recent Alerts" link="View All" to="/alerts" />
          <RecentAlerts alerts={recentAlerts} />
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-12 gap-4">
        <Card className="col-span-4">
          <CardHeader title="Temperature Trend (°C)" />
          <LineChart data={tempTrend} highlightIdx={3} />
        </Card>
        <Card className="col-span-3">
          <CardHeader title="Alerts by Type" />
          <div className="flex items-center gap-4 mt-2">
            <Donut size={120} stroke={16} segments={alertsByType} trackColor="#1f2937" />
            <div className="flex-1 text-xs space-y-2">
              {alertsByType.map((a) => (
                <div key={a.label} className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: a.color }} />{a.label}</span>
                  <span className="font-semibold">{a.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card className="col-span-2">
          <CardHeader title="Device Battery" />
          <div className="flex flex-col items-center pt-1">
            <div className="relative">
              <Donut size={120} stroke={14} segments={[{ value: avgBattery, color: '#22c55e' }, { value: 100 - avgBattery, color: '#1f2937' }]} trackColor="#1f2937" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-xl font-extrabold">{avgBattery}%</div>
                <div className="text-[9px] text-white/60 leading-tight text-center">Average<br/>Battery Level</div>
              </div>
            </div>
          </div>
        </Card>
        <Card className="col-span-3">
          <CardHeader title="Devices Online" link="Open Devices" to="/devices" />
          <div className="flex items-center gap-4 mt-2">
            <div className="relative">
              <Donut size={120} stroke={14} segments={[{ value: visible.filter(w => w.online).length, color: '#22c55e' }, { value: offline, color: '#ef4444' }]} trackColor="#1f2937" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-xl font-extrabold">{visible.length}</div>
                <div className="text-[9px] text-white/60 leading-tight text-center">Total Devices</div>
              </div>
            </div>
            <div className="flex-1 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" />Online</span>
                <span className="font-semibold">{visible.filter(w => w.online).length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500" />Offline</span>
                <span className="font-semibold">{offline}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {adding && <WorkerForm open onClose={() => setAdding(false)} />}
    </DashboardLayout>
  )
}

const greeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
}

const pct = (a, b) => b > 0 ? Math.round((a / b) * 100) : 0

function KpiCard({ icon, label, value, sub, tone, onClick }) {
  const tones = {
    green: 'bg-green-500/10 hover:bg-green-500/15',
    yellow: 'bg-yellow-500/10 hover:bg-yellow-500/15',
    red: 'bg-red-500/10 hover:bg-red-500/15',
    ink: 'bg-white/[0.04] hover:bg-white/[0.08]'
  }
  const subColor = {
    green: 'text-green-400', yellow: 'text-yellow-400', red: 'text-red-400', ink: 'text-white/50'
  }[tone]
  return (
    <button onClick={onClick} className={`${tones[tone]} rounded-xl p-4 border border-white/5 text-left transition`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-white/60 mb-1">{label}</div>
          <div className="text-3xl font-extrabold leading-none">{value}</div>
          <div className={`text-xs mt-2 ${subColor}`}>{sub}</div>
        </div>
        <div className="bg-white/5 w-9 h-9 rounded-lg flex items-center justify-center">{icon}</div>
      </div>
    </button>
  )
}

function Card({ children, className = '' }) {
  return <div className={`bg-neutral-800/60 border border-white/5 rounded-xl p-4 ${className}`}>{children}</div>
}

function CardHeader({ title, link, to }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      {link && to && <Link to={to} className="text-xs text-blue-400 font-medium hover:text-blue-300">{link}</Link>}
    </div>
  )
}

function SiteMap({ workers, onPinClick }) {
  const positions = [
    { x: '38%', y: '30%' }, { x: '70%', y: '28%' }, { x: '52%', y: '52%' },
    { x: '28%', y: '60%' }, { x: '62%', y: '70%' }
  ]
  const ringColor = (s) => ({ safe: 'ring-green-500', warning: 'ring-yellow-500', critical: 'ring-red-500', offline: 'ring-neutral-500' }[s])
  return (
    <div className="relative h-56 bg-neutral-900 rounded-lg overflow-hidden border border-white/5">
      <svg viewBox="0 0 600 280" className="absolute inset-0 w-full h-full opacity-60">
        <defs>
          <pattern id="iso" width="40" height="22" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
            <rect width="40" height="22" fill="#0f172a" />
            <rect width="40" height="22" fill="none" stroke="#334155" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="600" height="280" fill="url(#iso)" />
        {[
          [80, 60, 110, 90], [220, 50, 90, 80], [350, 40, 130, 100],
          [120, 170, 140, 80], [300, 180, 120, 70], [460, 150, 110, 90]
        ].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill="#1f2937" stroke="#334155" />
            <rect x={x + 6} y={y + 6} width={w - 12} height={6} fill="#334155" />
            <rect x={x + 6} y={y + 18} width={w - 12} height={6} fill="#334155" />
          </g>
        ))}
      </svg>
      {workers.map((w, i) => positions[i] && (
        <button
          key={w.id}
          onClick={() => onPinClick(w)}
          className="absolute -translate-x-1/2 -translate-y-1/2 group"
          style={{ left: positions[i].x, top: positions[i].y }}
          title={`${w.name} — ${w.zone}`}
        >
          <img src={w.photo} alt={w.name} className={`w-9 h-9 rounded-full object-cover ring-2 ${ringColor(w.status)} ring-offset-2 ring-offset-neutral-900 group-hover:scale-110 transition`} />
        </button>
      ))}
    </div>
  )
}

function Legend() {
  return (
    <div className="flex items-center gap-4 mt-3 text-xs text-white/70">
      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500" />Safe</span>
      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-500" />Warning</span>
      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" />Critical</span>
      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-neutral-500" />Offline</span>
    </div>
  )
}

function LiveTable({ workers }) {
  const statusColor = (s) => ({ safe: 'text-green-400', warning: 'text-yellow-400', critical: 'text-red-400', offline: 'text-white/50' }[s])
  return (
    <div>
      <div className="grid grid-cols-[1.4fr_0.9fr_0.7fr_0.6fr_0.6fr_0.6fr_0.6fr] gap-2 text-[10px] uppercase tracking-wide text-white/50 pb-2 border-b border-white/5">
        <span>Worker</span><span>Status</span><span>Location</span><span>Temp</span><span>Hum</span><span>Gas</span><span>Battery</span>
      </div>
      <div className="divide-y divide-white/5">
        {workers.slice(0, 5).map(w => (
          <Link key={w.id} to={`/workers/${w.id}`} className="grid grid-cols-[1.4fr_0.9fr_0.7fr_0.6fr_0.6fr_0.6fr_0.6fr] gap-2 items-center py-2 text-xs hover:bg-white/5 -mx-1 px-1 rounded">
            <div className="flex items-center gap-2 min-w-0">
              <img src={w.photo} className="w-6 h-6 rounded-full object-cover" alt="" />
              <span className="truncate">{w.name}</span>
            </div>
            <span className={`flex items-center gap-1.5 font-semibold ${statusColor(w.status)}`}>
              <StatusDot status={w.status} />
              {w.status === 'critical' ? 'Critical' : w.status === 'warning' ? 'Warning' : w.status === 'offline' ? 'Offline' : 'Safe'}
            </span>
            <span className="text-white/80">{w.zone}</span>
            <span>{w.sensors.tempC.toFixed(1)}</span>
            <span>{w.sensors.humidity}</span>
            <span>{w.sensors.gasPpm}</span>
            <span className="flex items-center gap-1"><BatteryCharging size={12} className="text-green-400" />{w.sensors.batteryPct}%</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

function RecentAlerts({ alerts }) {
  if (alerts.length === 0) {
    return <p className="text-xs text-white/50 py-4">No recent alerts.</p>
  }
  return (
    <div className="space-y-3">
      {alerts.map(a => (
        <Link
          key={a.id}
          to={a.workerId ? `/workers/${a.workerId}` : '/alerts'}
          className={`flex items-start gap-3 -mx-1 px-1 py-1 rounded hover:bg-white/5 ${a.acknowledged ? 'opacity-60' : ''}`}
        >
          <AlertIcon type={a.type} size="sm" />
          <div className="flex-1 min-w-0">
            <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-400' : a.severity === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>
              {a.label}
            </div>
            <div className="text-[11px] text-white/60">{a.worker} • {a.zone}</div>
          </div>
          <span className="text-[11px] text-white/50">{a.time}</span>
        </Link>
      ))}
    </div>
  )
}
