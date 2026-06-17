import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertTriangle, Phone, MapPin, Heart, Maximize2, Check } from 'lucide-react'
import { MobileHeader, BottomNav } from '../../components/MobileShell'
import { StatusPill } from '../../components/StatusPill'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'

const EMERGENCY_PHONE = '911'

export default function MobileEmergency() {
  useLiveSensors()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { workers, alerts, acknowledgeAlert, dismissAlert, session } = useApp()

  useEffect(() => { if (!session.role) navigate('/', { replace: true }) }, [session.role, navigate])

  const workerId = params.get('worker') || workers[0]?.id
  const worker = workers.find(w => w.id === workerId) || workers[0]

  if (!worker) {
    return (
      <div className="min-h-screen bg-neutral-100 flex flex-col">
        <MobileHeader title="No workers" role="emergency" />
        <div className="flex-1 flex items-center justify-center px-6 text-center text-sm text-neutral-500">
          A supervisor needs to add a worker first.
        </div>
        <BottomNav role="emergency" />
      </div>
    )
  }

  const workerAlerts = alerts.filter(a => a.workerId === worker.id && !a.dismissed)
  const activeAlert = workerAlerts.find(a => !a.acknowledged && a.severity === 'critical') || workerAlerts.find(a => !a.acknowledged) || null

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <MobileHeader title="Emergency Contact" role="emergency" />

      <div className="px-4 pb-24 space-y-4">
        {activeAlert ? (
          <section className="bg-red-500 text-white rounded-2xl p-4 flex items-center gap-3">
            <div className="bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center">
              <AlertTriangle size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm tracking-wide">{activeAlert.label.toUpperCase()}!</div>
              <div className="text-xs opacity-90 mt-0.5 truncate">{worker.name}</div>
              <div className="text-[11px] opacity-80">{worker.zone}</div>
            </div>
            <div className="text-xs opacity-90 self-start">{activeAlert.time}</div>
          </section>
        ) : (
          <section className="bg-green-500 text-white rounded-2xl p-4 flex items-center gap-3">
            <div className="bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center">
              <Check size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm tracking-wide">ALL CLEAR</div>
              <div className="text-xs opacity-90 mt-0.5">No active alerts</div>
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-3">
          <a href={worker.phone ? `tel:${worker.phone}` : `tel:${EMERGENCY_PHONE}`} className="bg-helmet text-neutral-900 rounded-xl py-3 flex items-center justify-center gap-2 font-semibold text-sm shadow">
            <Phone size={16} /> CALL WORKER
          </a>
          <Link to={`/workers/${worker.id}`} className="bg-white border border-neutral-200 text-neutral-900 rounded-xl py-3 flex items-center justify-center gap-2 font-semibold text-sm">
            <MapPin size={16} /> VIEW LOCATION
          </Link>
        </div>

        {activeAlert && (
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => acknowledgeAlert(activeAlert.id)} className="bg-blue-500/10 text-blue-700 rounded-xl py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5">
              <Check size={14} /> Acknowledge
            </button>
            <button onClick={() => dismissAlert(activeAlert.id)} className="bg-white border border-neutral-200 text-neutral-600 rounded-xl py-2.5 text-xs font-semibold">
              Dismiss
            </button>
          </div>
        )}

        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-3">Worker Information</h3>
          <div className="flex items-center gap-3">
            <img src={worker.photo} alt={worker.name} className="w-14 h-14 rounded-full object-cover bg-neutral-200" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-neutral-900 truncate">{worker.name}</div>
                <StatusPill status={worker.online ? 'online' : 'offline'} />
              </div>
              <div className="text-xs text-neutral-500 mt-0.5">ID: {worker.id}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-neutral-500">{worker.zone}</span>
                <span className="flex items-center gap-1 text-xs text-neutral-700">
                  <Heart size={14} className="fill-red-500 text-red-500" />
                  <span className="font-semibold">{worker.sensors.heartRate}</span>
                  <span className="text-neutral-400 text-[10px]">BPM</span>
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3">
            {workers.length > 1 && (
              <Link to={`/m/workers`} className="bg-neutral-100 hover:bg-neutral-200 rounded-lg py-2 text-xs font-medium text-center">Switch worker</Link>
            )}
            <Link to={`/workers/${worker.id}`} className="bg-neutral-100 hover:bg-neutral-200 rounded-lg py-2 text-xs font-medium text-center">Full profile</Link>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-3">Live Sensors</h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Field label="Heart Rate" value={`${worker.sensors.heartRate} bpm`} />
            <Field label="Temperature" value={`${worker.sensors.tempC.toFixed(1)} °C`} />
            <Field label="Humidity" value={`${worker.sensors.humidity}%`} />
            <Field label="Gas Level" value={`${worker.sensors.gasPpm} ppm`} />
            <Field label="Battery" value={`${worker.sensors.batteryPct}%`} />
            <Field label="Status" value={<StatusPill status={worker.status} />} />
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-3">Live Location</h3>
          <MapStub />
        </section>
      </div>

      <BottomNav role="emergency" />
    </div>
  )
}

function Field({ label, value }) {
  return (
    <div className="bg-neutral-50 rounded-lg p-2.5">
      <div className="text-[10px] text-neutral-500 mb-0.5">{label}</div>
      <div className="text-sm font-semibold text-neutral-900">{value}</div>
    </div>
  )
}

function MapStub() {
  return (
    <div className="relative h-44 rounded-xl bg-neutral-100 overflow-hidden">
      <svg viewBox="0 0 320 180" className="absolute inset-0 w-full h-full">
        <rect width="320" height="180" fill="#f3f4f6" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2="320" y1={i * 22 + 10} y2={i * 22 + 10} stroke="#e5e7eb" strokeWidth="1" />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v${i}`} y1="0" y2="180" x1={i * 28 + 10} x2={i * 28 + 10} stroke="#e5e7eb" strokeWidth="1" />
        ))}
        <path d="M0 70 L120 78 L180 95 L320 110" stroke="#d1d5db" strokeWidth="3" fill="none" />
        <path d="M180 0 L172 90 L160 180" stroke="#d1d5db" strokeWidth="2.5" fill="none" />
      </svg>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute w-16 h-16 rounded-full bg-red-500/20 -top-6 -left-6 animate-pulse" />
        <MapPin size={28} className="fill-red-500 text-white relative" strokeWidth={2.5} />
      </div>
      <button className="absolute top-2 right-2 bg-white rounded-md p-1.5 shadow"><Maximize2 size={14} /></button>
    </div>
  )
}
