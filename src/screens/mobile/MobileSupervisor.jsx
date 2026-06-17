import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, ChevronDown, Plus } from 'lucide-react'
import { useState } from 'react'
import { MobileHeader, BottomNav } from '../../components/MobileShell'
import { StatusPill } from '../../components/StatusPill'
import { Donut } from '../../components/Donut'
import { WorkerForm } from '../../components/WorkerForm'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'

export default function MobileSupervisor() {
  useLiveSensors()
  const navigate = useNavigate()
  const { workers, alerts, settings, updateSettings, sites, session } = useApp()

  useEffect(() => { if (!session.role) navigate('/', { replace: true }) }, [session.role, navigate])

  const [adding, setAdding] = useState(false)
  const [siteOpen, setSiteOpen] = useState(false)

  const visible = settings.selectedSiteId === 'all' ? workers : workers.filter(w => w.siteId === settings.selectedSiteId)
  const counts = visible.reduce((a, w) => { a[w.status] = (a[w.status] || 0) + 1; return a }, {})
  const safe = counts.safe || 0
  const warning = counts.warning || 0
  const critical = counts.critical || 0
  const offline = counts.offline || 0
  const total = visible.length

  const siteLabel = settings.selectedSiteId === 'all' ? 'All Sites' : (sites.find(s => s.id === settings.selectedSiteId)?.name?.split('—')[0]?.trim() || 'All Sites')

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <MobileHeader />

      <div className="px-4 pb-24 space-y-4">
        <section className="bg-neutral-900 rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Site Overview</h2>
            <div className="relative">
              <button onClick={() => setSiteOpen(o => !o)} className="bg-neutral-800 hover:bg-neutral-700 text-xs rounded-lg px-2.5 py-1.5 flex items-center gap-1">
                {siteLabel} <ChevronDown size={14} />
              </button>
              {siteOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-neutral-800 border border-white/10 rounded-lg shadow-xl z-30 overflow-hidden">
                  <button onClick={() => { updateSettings({ selectedSiteId: 'all' }); setSiteOpen(false) }} className="block w-full text-left px-3 py-2 text-xs hover:bg-white/5">All Sites</button>
                  {sites.map(s => (
                    <button key={s.id} onClick={() => { updateSettings({ selectedSiteId: s.id }); setSiteOpen(false) }} className="block w-full text-left px-3 py-2 text-xs hover:bg-white/5 truncate">{s.name}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <Stat value={total} label="Workers On Site" tone="green" />
            <Stat value={critical} label="Active Alerts" tone="red" />
            <Stat value={safe} label="Safe Workers" tone="green" />
            <Stat value={offline} label="Offline Workers" tone="white" />
          </div>
        </section>

        <button onClick={() => setAdding(true)} className="w-full bg-helmet hover:bg-yellow-400 text-neutral-900 rounded-xl py-3 flex items-center justify-center gap-2 text-sm font-bold">
          <Plus size={16} /> Add Worker
        </button>

        <section className="bg-white rounded-2xl p-4">
          <Header title="Live Status Overview" link="View All" to="/m/workers" />
          <div className="flex items-center gap-4 mt-3">
            <div className="relative">
              <Donut
                size={130}
                stroke={14}
                segments={[
                  { value: safe, color: '#22c55e' },
                  { value: warning, color: '#eab308' },
                  { value: critical, color: '#ef4444' },
                  { value: offline, color: '#9ca3af' }
                ]}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-2xl font-extrabold">{total}</div>
                <div className="text-[10px] text-neutral-500">Total Workers</div>
              </div>
            </div>
            <div className="flex-1 space-y-2 text-sm">
              <Legend color="bg-green-500" label="Safe" value={safe} />
              <Legend color="bg-yellow-500" label="Warning" value={warning} />
              <Legend color="bg-red-500" label="Critical" value={critical} />
              <Legend color="bg-neutral-300" label="Offline" value={offline} />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4">
          <Header title="Live Monitoring" link="View All" to="/m/workers" />
          <div className="mt-2 divide-y divide-neutral-100">
            {visible.slice(0, 4).map((w) => (
              <Link key={w.id} to={`/m/emergency?worker=${w.id}`} className="flex items-center gap-3 py-2.5">
                <img src={w.photo} alt={w.name} className="w-9 h-9 rounded-full object-cover bg-neutral-200" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-neutral-900 truncate">{w.name}</div>
                  <div className="text-xs text-neutral-500">{w.zone}</div>
                </div>
                <StatusPill status={w.status} />
                <ChevronRight size={16} className="text-neutral-400" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <BottomNav role="supervisor" />
      <WorkerForm open={adding} onClose={() => setAdding(false)} />
    </div>
  )
}

function Stat({ value, label, tone }) {
  const color = { green: 'text-green-400', red: 'text-red-400', white: 'text-white' }[tone]
  return (
    <div className="bg-neutral-800/60 rounded-xl px-2 py-2.5 flex flex-col items-center justify-center text-center">
      <div className={`text-2xl font-extrabold leading-none ${color}`}>{value}</div>
      <div className="text-[9px] text-white/70 mt-1.5 leading-tight">{label}</div>
    </div>
  )
}

function Header({ title, link, to }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
      {link && to && <Link to={to} className="text-xs text-blue-600 font-medium">{link}</Link>}
    </div>
  )
}

function Legend({ color, label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${color}`} />{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}
