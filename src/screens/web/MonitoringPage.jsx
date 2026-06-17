import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, BatteryCharging } from 'lucide-react'
import { DashboardLayout, SearchBar } from '../../components/DashboardLayout'
import { StatusDot, StatusPill } from '../../components/StatusPill'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'

export default function MonitoringPage() {
  useLiveSensors()
  const { workers, settings } = useApp()
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('status')

  const rows = useMemo(() => {
    const filtered = workers.filter(w => {
      if (settings.selectedSiteId !== 'all' && w.siteId !== settings.selectedSiteId) return false
      if (query && !w.name.toLowerCase().includes(query.toLowerCase()) && !w.id.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
    const order = { critical: 0, warning: 1, safe: 2, offline: 3 }
    if (sortBy === 'status') return [...filtered].sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9))
    if (sortBy === 'name') return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    if (sortBy === 'temp') return [...filtered].sort((a, b) => b.sensors.tempC - a.sensors.tempC)
    return filtered
  }, [workers, query, sortBy, settings.selectedSiteId])

  return (
    <DashboardLayout title="Live Monitoring" subtitle="All workers, sortable, real-time sensors">
      <div className="flex items-center gap-2 flex-wrap">
        <SearchBar value={query} onChange={setQuery} />
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white">
          <option value="status">Sort by Status</option>
          <option value="name">Sort by Name</option>
          <option value="temp">Sort by Temperature</option>
        </select>
      </div>

      <div className="bg-neutral-800/60 border border-white/5 rounded-xl overflow-hidden">
        <div className="grid grid-cols-[2fr_1fr_1fr_0.8fr_0.8fr_0.8fr_0.8fr_0.4fr] gap-3 px-4 py-3 text-[10px] uppercase tracking-wide text-white/50 border-b border-white/5">
          <span>Worker</span><span>Status</span><span>Zone</span><span>Heart</span><span>Temp</span><span>Humidity</span><span>Gas</span><span></span>
        </div>
        <div className="divide-y divide-white/5">
          {rows.length === 0 ? (
            <div className="p-8 text-center text-sm text-white/50">No workers match.</div>
          ) : rows.map(w => (
            <Link key={w.id} to={`/workers/${w.id}`} className="grid grid-cols-[2fr_1fr_1fr_0.8fr_0.8fr_0.8fr_0.8fr_0.4fr] gap-3 px-4 py-3 items-center text-sm hover:bg-white/5">
              <div className="flex items-center gap-3 min-w-0">
                <img src={w.photo} className="w-8 h-8 rounded-full object-cover" alt="" />
                <div className="min-w-0">
                  <div className="font-medium truncate">{w.name}</div>
                  <div className="text-[10px] text-white/50">{w.id}</div>
                </div>
              </div>
              <StatusPill status={w.status} />
              <span className="text-white/80 text-xs">{w.zone}</span>
              <span className="text-xs">{w.sensors.heartRate} <span className="text-white/40">bpm</span></span>
              <span className="text-xs">{w.sensors.tempC.toFixed(1)} <span className="text-white/40">°C</span></span>
              <span className="text-xs">{w.sensors.humidity}<span className="text-white/40">%</span></span>
              <span className="text-xs">{w.sensors.gasPpm} <span className="text-white/40">ppm</span></span>
              <ChevronRight size={14} className="text-white/40 justify-self-end" />
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
