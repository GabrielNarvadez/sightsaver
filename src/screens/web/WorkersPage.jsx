import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Phone, MapPin, BatteryCharging } from 'lucide-react'
import { DashboardLayout, SearchBar } from '../../components/DashboardLayout'
import { WorkerForm } from '../../components/WorkerForm'
import { ConfirmDialog } from '../../components/Modal'
import { StatusPill } from '../../components/StatusPill'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'

export default function WorkersPage() {
  useLiveSensors()
  const { workers, removeWorker, settings } = useApp()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    return workers.filter(w => {
      if (settings.selectedSiteId !== 'all' && w.siteId !== settings.selectedSiteId) return false
      if (statusFilter !== 'all' && w.status !== statusFilter) return false
      if (query && !w.name.toLowerCase().includes(query.toLowerCase()) && !w.id.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
  }, [workers, query, statusFilter, settings.selectedSiteId])

  return (
    <DashboardLayout title="Workers" subtitle={`${workers.length} total · ${filtered.length} shown`}>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <SearchBar value={query} onChange={setQuery} placeholder="Search by name or ID…" />
          <FilterChip label="All" active={statusFilter === 'all'} onClick={() => setStatusFilter('all')} />
          <FilterChip label="Safe" active={statusFilter === 'safe'} onClick={() => setStatusFilter('safe')} tone="green" />
          <FilterChip label="Warning" active={statusFilter === 'warning'} onClick={() => setStatusFilter('warning')} tone="yellow" />
          <FilterChip label="Critical" active={statusFilter === 'critical'} onClick={() => setStatusFilter('critical')} tone="red" />
        </div>
        <button
          onClick={() => setAdding(true)}
          className="bg-helmet hover:bg-yellow-400 text-neutral-900 font-semibold rounded-lg px-4 py-2 text-sm flex items-center gap-2"
        >
          <Plus size={16} /> Add Worker
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState onAdd={() => setAdding(true)} />
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {filtered.map(w => (
            <WorkerCard
              key={w.id}
              worker={w}
              onEdit={() => setEditing(w)}
              onDelete={() => setDeleting(w)}
            />
          ))}
        </div>
      )}

      {adding && <WorkerForm open onClose={() => setAdding(false)} />}
      {editing && <WorkerForm open onClose={() => setEditing(null)} worker={editing} />}
      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => removeWorker(deleting.id)}
        title="Delete worker?"
        message={`This will remove ${deleting?.name} and all their alerts. This can't be undone.`}
        confirmLabel="Delete worker"
      />
    </DashboardLayout>
  )
}

function WorkerCard({ worker, onEdit, onDelete }) {
  return (
    <div className="bg-neutral-800/60 border border-white/5 rounded-xl p-4 hover:border-white/15 transition">
      <div className="flex items-start gap-3">
        <Link to={`/workers/${worker.id}`} className="shrink-0">
          <img src={worker.photo} alt={worker.name} className="w-14 h-14 rounded-full object-cover bg-white/10" />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/workers/${worker.id}`} className="block font-semibold truncate hover:text-helmet">{worker.name}</Link>
          <div className="text-[11px] text-white/60">{worker.id}</div>
          <div className="flex items-center gap-2 text-xs text-white/70 mt-1">
            <MapPin size={12} /> {worker.zone}
          </div>
        </div>
        <StatusPill status={worker.status} />
      </div>

      <div className="grid grid-cols-3 gap-2 mt-4 text-center">
        <Stat label="Heart" value={`${worker.sensors.heartRate}`} unit="BPM" />
        <Stat label="Temp" value={worker.sensors.tempC.toFixed(1)} unit="°C" />
        <Stat label="Gas" value={worker.sensors.gasPpm} unit="ppm" />
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
        <div className="flex items-center gap-1.5 text-xs text-white/60">
          <BatteryCharging size={12} className="text-green-400" /> {worker.sensors.batteryPct}%
        </div>
        <div className="flex items-center gap-1">
          {worker.phone && (
            <a href={`tel:${worker.phone}`} className="bg-white/5 hover:bg-white/10 rounded-md p-1.5" title="Call worker">
              <Phone size={14} />
            </a>
          )}
          <button onClick={onEdit} className="bg-white/5 hover:bg-white/10 rounded-md p-1.5" title="Edit"><Pencil size={14} /></button>
          <button onClick={onDelete} className="bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-md p-1.5" title="Delete"><Trash2 size={14} /></button>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, unit }) {
  return (
    <div className="bg-white/[0.04] rounded-lg py-2">
      <div className="text-[10px] text-white/50">{label}</div>
      <div className="text-sm font-bold">{value}<span className="text-[9px] font-normal text-white/40 ml-0.5">{unit}</span></div>
    </div>
  )
}

function FilterChip({ label, active, onClick, tone }) {
  const toneCls = active
    ? (tone === 'green' ? 'bg-green-500/20 text-green-300 border-green-500/40'
      : tone === 'yellow' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
      : tone === 'red' ? 'bg-red-500/20 text-red-300 border-red-500/40'
      : 'bg-helmet text-neutral-900 border-helmet')
    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
  return (
    <button onClick={onClick} className={`text-xs font-medium rounded-lg px-3 py-2 border ${toneCls}`}>{label}</button>
  )
}

function EmptyState({ onAdd }) {
  return (
    <div className="bg-neutral-800/60 border border-dashed border-white/10 rounded-xl p-12 text-center">
      <p className="text-sm text-white/70">No workers match the current filters.</p>
      <button onClick={onAdd} className="mt-4 bg-helmet hover:bg-yellow-400 text-neutral-900 font-semibold rounded-lg px-4 py-2 text-sm inline-flex items-center gap-2">
        <Plus size={16} /> Add a worker
      </button>
    </div>
  )
}
