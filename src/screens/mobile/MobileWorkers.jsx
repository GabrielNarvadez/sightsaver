import { useState, useMemo, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, ChevronRight, Trash2, Pencil, Search } from 'lucide-react'
import { MobileHeader, BottomNav } from '../../components/MobileShell'
import { StatusPill } from '../../components/StatusPill'
import { WorkerForm } from '../../components/WorkerForm'
import { ConfirmDialog } from '../../components/Modal'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'

export default function MobileWorkers() {
  useLiveSensors()
  const navigate = useNavigate()
  const { workers, removeWorker, session } = useApp()
  useEffect(() => { if (!session.role) navigate('/', { replace: true }) }, [session.role, navigate])

  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    if (!query) return workers
    return workers.filter(w => w.name.toLowerCase().includes(query.toLowerCase()) || w.id.toLowerCase().includes(query.toLowerCase()))
  }, [workers, query])

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <MobileHeader title="Workers" subtitle={`${workers.length} total`} />

      <div className="px-4 pb-24 space-y-3 pt-2">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search workers"
            className="w-full bg-white border border-neutral-200 rounded-lg pl-9 pr-3 py-2.5 text-sm"
          />
        </div>

        <button onClick={() => setAdding(true)} className="w-full bg-helmet hover:bg-yellow-400 text-neutral-900 rounded-xl py-3 flex items-center justify-center gap-2 text-sm font-bold">
          <Plus size={16} /> Add Worker
        </button>

        <section className="bg-white rounded-2xl divide-y divide-neutral-100">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-sm text-neutral-500">No workers match.</div>
          ) : filtered.map(w => (
            <div key={w.id} className="flex items-center gap-3 p-3">
              <Link to={`/m/emergency?worker=${w.id}`} className="flex items-center gap-3 flex-1 min-w-0">
                <img src={w.photo} alt={w.name} className="w-10 h-10 rounded-full object-cover bg-neutral-200" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-neutral-900 truncate">{w.name}</div>
                  <div className="text-[11px] text-neutral-500 truncate">{w.zone} · {w.sensors.tempC.toFixed(1)}°C · {w.sensors.heartRate}bpm</div>
                </div>
                <StatusPill status={w.status} />
              </Link>
              <button onClick={() => setEditing(w)} className="text-neutral-500 p-1.5"><Pencil size={14} /></button>
              <button onClick={() => setDeleting(w)} className="text-red-500 p-1.5"><Trash2 size={14} /></button>
            </div>
          ))}
        </section>
      </div>

      <BottomNav role="supervisor" />

      {adding && <WorkerForm open onClose={() => setAdding(false)} />}
      {editing && <WorkerForm open onClose={() => setEditing(null)} worker={editing} />}
      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => removeWorker(deleting.id)}
        title="Delete worker?"
        message={`Remove ${deleting?.name} and their alerts. Can't be undone.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
