import { Bell, Building2, ChevronDown, Calendar, Users, ShieldCheck, AlertTriangle, OctagonAlert, CircleOff, BatteryCharging } from 'lucide-react'
import { SidebarSupervisor } from '../../components/Sidebar'
import { Donut } from '../../components/Donut'
import { LineChart } from '../../components/LineChart'
import { AlertIcon } from '../../components/AlertIcon'
import { StatusDot } from '../../components/StatusPill'
import { useLiveSensors } from '../../lib/useLiveSensors'
import { initialAlerts, tempTrend, alertsByType, SUPERVISOR } from '../../lib/demoData'

const SUPERVISOR_USER = {
  name: SUPERVISOR.name,
  role: SUPERVISOR.role,
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces'
}

export default function WebSupervisor() {
  const workers = useLiveSensors()
  const counts = workers.reduce((a, w) => { a[w.status] = (a[w.status] || 0) + 1; return a }, {})
  const total = workers.length
  const safe = counts.safe || 0
  const warning = counts.warning || 0
  const critical = counts.critical || 0
  const offline = counts.offline || 0

  return (
    <div className="flex min-h-screen bg-neutral-900 text-white">
      <SidebarSupervisor user={SUPERVISOR_USER} />
      <main className="flex-1 px-8 py-6 space-y-6 overflow-x-hidden">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <h1 className="text-xl font-bold">Good morning, John!</h1>
            <p className="text-white/60 text-sm">Here's what's happening on your sites today.</p>
          </div>
          <div className="flex items-center gap-3">
            <Pill icon={<Building2 size={14} />} label="All Sites" />
            <Pill icon={<Calendar size={14} />} label="May 20, 2026" />
            <button className="relative bg-white/5 rounded-lg w-9 h-9 flex items-center justify-center">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
            </button>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-5 gap-4">
          <KpiCard icon={<Users size={18} className="text-white/70" />} label="Total Workers" value={total} sub="On Site" tone="ink" />
          <KpiCard icon={<ShieldCheck size={18} className="text-green-400" />} label="Safe" value={safe} sub={`${Math.round(safe / total * 100)}%`} tone="green" />
          <KpiCard icon={<AlertTriangle size={18} className="text-yellow-400" />} label="Warnings" value={warning} sub={`${Math.round(warning / total * 100)}%`} tone="yellow" />
          <KpiCard icon={<OctagonAlert size={18} className="text-red-400" />} label="Critical Alerts" value={critical} sub={`${Math.round(critical / total * 100)}%`} tone="red" />
          <KpiCard icon={<CircleOff size={18} className="text-white/50" />} label="Offline" value={offline} sub="0%" tone="ink" />
        </div>

        {/* Mid row */}
        <div className="grid grid-cols-12 gap-4">
          <Card className="col-span-5">
            <CardHeader title="Live Site Overview" />
            <SiteMap workers={workers} />
            <Legend />
          </Card>
          <Card className="col-span-4">
            <CardHeader title="Live Monitoring" />
            <LiveTable workers={workers} />
            <button className="text-blue-400 text-xs font-medium mt-3">View All Workers</button>
          </Card>
          <Card className="col-span-3">
            <CardHeader title="Recent Alerts" link="View All" />
            <RecentAlerts />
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
                <Donut size={120} stroke={14} segments={[{ value: 94, color: '#22c55e' }, { value: 6, color: '#1f2937' }]} trackColor="#1f2937" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-xl font-extrabold">94%</div>
                  <div className="text-[9px] text-white/60 leading-tight text-center">Average<br/>Battery Level</div>
                </div>
              </div>
            </div>
          </Card>
          <Card className="col-span-3">
            <CardHeader title="Devices Online" />
            <div className="flex items-center gap-4 mt-2">
              <div className="relative">
                <Donut size={120} stroke={14} segments={[{ value: 30, color: '#22c55e' }]} trackColor="#1f2937" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-xl font-extrabold">30</div>
                  <div className="text-[9px] text-white/60 leading-tight text-center">Total Devices</div>
                </div>
              </div>
              <div className="flex-1 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500" />Online</span>
                  <span className="font-semibold">30 (100%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500" />Offline</span>
                  <span className="font-semibold">0 (0%)</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}

function Pill({ icon, label }) {
  return (
    <button className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-2 flex items-center gap-2 text-sm">
      {icon}<span>{label}</span><ChevronDown size={14} className="text-white/60" />
    </button>
  )
}

function KpiCard({ icon, label, value, sub, tone }) {
  const tones = {
    green: 'bg-green-500/10',
    yellow: 'bg-yellow-500/10',
    red: 'bg-red-500/10',
    ink: 'bg-white/[0.04]'
  }
  const subColor = {
    green: 'text-green-400', yellow: 'text-yellow-400', red: 'text-red-400', ink: 'text-white/50'
  }[tone]
  return (
    <div className={`${tones[tone]} rounded-xl p-4 border border-white/5`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-white/60 mb-1">{label}</div>
          <div className="text-3xl font-extrabold leading-none">{value}</div>
          <div className={`text-xs mt-2 ${subColor}`}>{sub}</div>
        </div>
        <div className="bg-white/5 w-9 h-9 rounded-lg flex items-center justify-center">{icon}</div>
      </div>
    </div>
  )
}

function Card({ children, className = '' }) {
  return <div className={`bg-neutral-800/60 border border-white/5 rounded-xl p-4 ${className}`}>{children}</div>
}

function CardHeader({ title, link }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      {link && <button className="text-xs text-blue-400 font-medium">{link}</button>}
    </div>
  )
}

function SiteMap({ workers }) {
  // Stylized isometric map; worker pins position-mapped by index.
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
        {/* Buildings */}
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
      {workers.slice(0, 5).map((w, i) => (
        <div key={w.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: positions[i].x, top: positions[i].y }}>
          <img src={w.photo} alt="" className={`w-9 h-9 rounded-full object-cover ring-2 ${ringColor(w.status)} ring-offset-2 ring-offset-neutral-900`} />
        </div>
      ))}
      {/* Map controls */}
      <div className="absolute right-2 top-2 flex flex-col gap-1">
        <button className="bg-white/10 backdrop-blur w-7 h-7 rounded-md text-white text-lg leading-none flex items-center justify-center">+</button>
        <button className="bg-white/10 backdrop-blur w-7 h-7 rounded-md text-white text-lg leading-none flex items-center justify-center">−</button>
        <button className="bg-white/10 backdrop-blur w-7 h-7 rounded-md text-white text-xs flex items-center justify-center">⊕</button>
      </div>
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
  const statusColor = (s) => ({ safe: 'text-green-400', warning: 'text-yellow-400', critical: 'text-red-400' }[s])
  return (
    <div>
      <div className="grid grid-cols-[1.4fr_0.9fr_0.7fr_0.6fr_0.6fr_0.6fr_0.6fr] gap-2 text-[10px] uppercase tracking-wide text-white/50 pb-2 border-b border-white/5">
        <span>Worker</span><span>Status</span><span>Location</span><span>Temp (°C)</span><span>Humidity (%)</span><span>Gas (ppm)</span><span>Battery</span>
      </div>
      <div className="divide-y divide-white/5">
        {workers.map(w => (
          <div key={w.id} className="grid grid-cols-[1.4fr_0.9fr_0.7fr_0.6fr_0.6fr_0.6fr_0.6fr] gap-2 items-center py-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <img src={w.photo} className="w-6 h-6 rounded-full object-cover" alt="" />
              <span className="truncate">{w.name}</span>
            </div>
            <span className={`flex items-center gap-1.5 font-semibold ${statusColor(w.status)}`}>
              <StatusDot status={w.status} />
              {w.status === 'critical' ? 'Critical' : w.status === 'warning' ? 'Warning' : 'Safe'}
            </span>
            <span className="text-white/80">{w.zone}</span>
            <span>{w.sensors.tempC.toFixed(1)}</span>
            <span>{w.sensors.humidity}</span>
            <span>{w.sensors.gasPpm}</span>
            <span className="flex items-center gap-1"><BatteryCharging size={12} className="text-green-400" />{w.sensors.batteryPct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RecentAlerts() {
  return (
    <div className="space-y-3">
      {initialAlerts.map(a => (
        <div key={a.id} className="flex items-start gap-3">
          <AlertIcon type={a.type} size="sm" />
          <div className="flex-1 min-w-0">
            <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-400' : a.severity === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>
              {a.label}
            </div>
            <div className="text-[11px] text-white/60">{a.worker} • {a.zone}</div>
          </div>
          <span className="text-[11px] text-white/50">{a.time}</span>
        </div>
      ))}
    </div>
  )
}
