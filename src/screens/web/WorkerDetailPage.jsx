import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Pencil, Trash2, Phone, Heart, Thermometer, Droplets, Wind, BatteryFull, MapPin } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { WorkerForm } from '../../components/WorkerForm'
import { ConfirmDialog } from '../../components/Modal'
import { StatusPill } from '../../components/StatusPill'
import { AlertIcon } from '../../components/AlertIcon'
import { LineChart } from '../../components/LineChart'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'
import { tempTrend } from '../../lib/demoData'

export default function WorkerDetailPage() {
  useLiveSensors()
  const { id } = useParams()
  const navigate = useNavigate()
  const { workers, alerts, sites, removeWorker, updateWorker, acknowledgeAlert, dismissAlert } = useApp()
  const worker = workers.find(w => w.id === id)
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)

  if (!worker) {
    return (
      <DashboardLayout title="Worker not found">
        <div className="bg-neutral-800/60 border border-white/5 rounded-xl p-8 text-center">
          <p className="text-white/70">This worker no longer exists.</p>
          <Link to="/workers" className="text-blue-400 font-medium text-sm mt-3 inline-block">← Back to workers</Link>
        </div>
      </DashboardLayout>
    )
  }

  const site = sites.find(s => s.id === worker.siteId)
  const workerAlerts = alerts.filter(a => a.workerId === worker.id && !a.dismissed)

  return (
    <DashboardLayout title={worker.name} subtitle={`${worker.id} · ${site?.name || 'No site'}`}>
      <div className="flex items-center gap-2">
        <button onClick={() => navigate('/workers')} className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-2 text-sm flex items-center gap-2">
          <ArrowLeft size={14} /> Back
        </button>
        <div className="flex-1" />
        {worker.phone && (
          <a href={`tel:${worker.phone}`} className="bg-helmet hover:bg-yellow-400 text-neutral-900 font-semibold rounded-lg px-3 py-2 text-sm flex items-center gap-2">
            <Phone size={14} /> Call
          </a>
        )}
        <button onClick={() => setEditing(true)} className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-2 text-sm flex items-center gap-2">
          <Pencil size={14} /> Edit
        </button>
        <button onClick={() => setDeleting(true)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg px-3 py-2 text-sm flex items-center gap-2">
          <Trash2 size={14} /> Delete
        </button>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <Card className="col-span-4">
          <div className="flex items-center gap-3">
            <img src={worker.photo} alt={worker.name} className="w-16 h-16 rounded-full object-cover" />
            <div className="flex-1">
              <div className="font-semibold">{worker.name}</div>
              <div className="text-xs text-white/60">{worker.zone} · {site?.name?.split('—')[0]?.trim() || ''}</div>
              <div className="mt-1.5"><StatusPill status={worker.status} /></div>
            </div>
          </div>
          <button
            onClick={() => updateWorker(worker.id, { online: !worker.online })}
            className={`mt-4 w-full rounded-lg px-3 py-2 text-sm font-medium ${worker.online ? 'bg-green-500/15 text-green-400 hover:bg-green-500/25' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
          >
            {worker.online ? '● Online — toggle to offline' : '○ Offline — toggle to online'}
          </button>
        </Card>

        <Card className="col-span-8">
          <h3 className="text-sm font-semibold mb-3">Live Sensors</h3>
          <div className="grid grid-cols-5 gap-2">
            <Metric icon={<Heart size={16} className="text-red-400" />} value={worker.sensors.heartRate} unit="BPM" label="Heart Rate" />
            <Metric icon={<Thermometer size={16} className="text-orange-300" />} value={worker.sensors.tempC.toFixed(1)} unit="°C" label="Temperature" />
            <Metric icon={<Droplets size={16} className="text-blue-300" />} value={worker.sensors.humidity} unit="%" label="Humidity" />
            <Metric icon={<Wind size={16} className="text-yellow-300" />} value={worker.sensors.gasPpm} unit="ppm" label="Gas Level" />
            <Metric icon={<BatteryFull size={16} className="text-green-400" />} value={worker.sensors.batteryPct} unit="%" label="Battery" />
          </div>
        </Card>

        <Card className="col-span-8">
          <h3 className="text-sm font-semibold mb-3">Temperature Trend (24h)</h3>
          <LineChart data={tempTrend} highlightIdx={3} />
        </Card>

        <Card className="col-span-4">
          <h3 className="text-sm font-semibold mb-3">Alert History</h3>
          {workerAlerts.length === 0 ? (
            <p className="text-sm text-white/50">No alerts for this worker.</p>
          ) : (
            <div className="space-y-3">
              {workerAlerts.map(a => (
                <div key={a.id} className={`flex items-start gap-3 ${a.acknowledged ? 'opacity-50' : ''}`}>
                  <AlertIcon type={a.type} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-400' : a.severity === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>{a.label}</div>
                    <div className="text-[11px] text-white/60">{a.zone} · {a.time}</div>
                    {!a.acknowledged && (
                      <div className="mt-1 flex gap-2">
                        <button onClick={() => acknowledgeAlert(a.id)} className="text-[11px] text-blue-400 font-medium">Acknowledge</button>
                        <button onClick={() => dismissAlert(a.id)} className="text-[11px] text-white/50 font-medium">Dismiss</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {editing && <WorkerForm open onClose={() => setEditing(false)} worker={worker} />}
      <ConfirmDialog
        open={deleting}
        onClose={() => setDeleting(false)}
        onConfirm={() => { removeWorker(worker.id); navigate('/workers') }}
        title="Delete worker?"
        message={`This will permanently remove ${worker.name} and all their alerts.`}
        confirmLabel="Delete worker"
      />
    </DashboardLayout>
  )
}

function Card({ children, className = '' }) {
  return <div className={`bg-neutral-800/60 border border-white/5 rounded-xl p-4 ${className}`}>{children}</div>
}

function Metric({ icon, value, unit, label }) {
  return (
    <div className="bg-white/[0.04] rounded-lg p-3 text-center">
      <div className="flex items-center justify-center mb-1">{icon}</div>
      <div className="text-xs text-white/60 mb-1">{label}</div>
      <div className="text-xl font-extrabold leading-none">{value}</div>
      <div className="text-[10px] text-white/50 mt-0.5">{unit}</div>
    </div>
  )
}
