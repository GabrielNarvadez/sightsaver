import { useState, useRef, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { Heart, Thermometer, Droplets, Wind, BatteryFull, MapPin, Phone, AlertTriangle, ChevronDown, Info, Bell, Check } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { AlertIcon } from '../../components/AlertIcon'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'

const SUPERVISOR_PHONE = '+639170000900'
const EMERGENCY_PHONE = '911'

export default function WebEmergency() {
  useLiveSensors()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { workers, alerts, acknowledgeAlert, dismissAlert } = useApp()
  const watchedId = params.get('worker') || workers[0]?.id
  const worker = workers.find(w => w.id === watchedId) || workers[0]

  const [switcherOpen, setSwitcherOpen] = useState(false)
  const switcherRef = useRef(null)
  useEffect(() => {
    const onClick = (e) => { if (switcherRef.current && !switcherRef.current.contains(e.target)) setSwitcherOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  if (!worker) {
    return (
      <DashboardLayout title="No workers" subtitle="There are no workers to monitor." role="emergency">
        <div className="bg-neutral-800/60 border border-white/5 rounded-xl p-8 text-center text-sm text-white/70">
          A supervisor needs to add a worker first.
        </div>
      </DashboardLayout>
    )
  }

  const workerAlerts = alerts.filter(a => a.workerId === worker.id && !a.dismissed)
  const activeAlert = workerAlerts.find(a => !a.acknowledged && a.severity === 'critical') || workerAlerts.find(a => !a.acknowledged) || null

  const switchTo = (id) => {
    params.set('worker', id)
    setParams(params, { replace: true })
    setSwitcherOpen(false)
  }

  return (
    <DashboardLayout
      title="Welcome, Maria!"
      subtitle="Stay updated with the safety of your worker."
      role="emergency"
      actions={
        <div ref={switcherRef} className="relative">
          <button onClick={() => setSwitcherOpen(o => !o)} className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-2 flex items-center gap-2 text-sm">
            <span className="w-5 h-5 rounded-full bg-helmet/20 text-helmet text-[10px] font-bold flex items-center justify-center">{initials(worker.name)}</span>
            <span>{worker.name}</span>
            <ChevronDown size={14} className="text-white/60" />
          </button>
          {switcherOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-neutral-800 border border-white/10 rounded-lg shadow-xl z-30 overflow-hidden">
              {workers.map(w => (
                <button key={w.id} onClick={() => switchTo(w.id)} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/5 ${w.id === worker.id ? 'bg-white/5' : ''}`}>
                  <img src={w.photo} className="w-6 h-6 rounded-full object-cover" alt="" />
                  <span className="flex-1 text-left truncate">{w.name}</span>
                  {w.id === worker.id && <Check size={14} className="text-helmet" />}
                </button>
              ))}
            </div>
          )}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-4">
        <Card className="col-span-5">
          <h3 className="text-sm font-semibold mb-4">Worker Status</h3>
          <div className="flex items-center gap-3 mb-5">
            <img src={worker.photo} alt={worker.name} className="w-14 h-14 rounded-full object-cover" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-lg">{worker.name}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${worker.online ? 'bg-green-500/15 text-green-400' : 'bg-white/10 text-white/60'}`}>
                  {worker.online ? 'ONLINE' : 'OFFLINE'}
                </span>
              </div>
              <div className="text-[11px] text-white/60">ID: {worker.id}</div>
              <div className="text-xs text-white/70 mt-0.5">{worker.zone}</div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            <Metric icon={<Heart size={16} className="text-red-400" />} value={worker.sensors.heartRate} unit="BPM" label="Heart Rate" />
            <Metric icon={<Thermometer size={16} className="text-orange-300" />} value={worker.sensors.tempC.toFixed(1)} unit="°C" label="Temperature" />
            <Metric icon={<Droplets size={16} className="text-blue-300" />} value={worker.sensors.humidity} unit="%" label="Humidity" />
            <Metric icon={<Wind size={16} className="text-yellow-300" />} value={worker.sensors.gasPpm} unit="ppm" label="Gas Level" />
            <Metric icon={<BatteryFull size={16} className="text-green-400" />} value={worker.sensors.batteryPct} unit="%" label="Battery" />
          </div>

          <h4 className="text-sm font-semibold mt-6 mb-2">Current Location</h4>
          <div className="flex gap-3">
            <div className="flex-1"><MapStub /></div>
            <div className="w-44 self-stretch flex flex-col justify-center bg-white/[0.03] rounded-lg p-3">
              <div className="font-semibold text-sm">{worker.zone}</div>
              <div className="text-xs text-white/60 mt-0.5">Building Site 1<br/>Main Area</div>
              <Link to={`/workers/${worker.id}`} className="mt-3 bg-white/10 hover:bg-white/20 text-xs rounded-md px-3 py-1.5 flex items-center justify-center gap-1.5">
                <MapPin size={12} /> View on Map
              </Link>
            </div>
          </div>
        </Card>

        {activeAlert ? (
          <Card className="col-span-4 border-red-500/40 bg-red-500/[0.07]">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">Active Alert</span>
            <div className="flex items-start gap-3 mt-3">
              <div className="bg-red-500/20 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                <AlertTriangle size={26} className="text-red-400" />
              </div>
              <div className="flex-1">
                <div className="text-2xl font-extrabold">{activeAlert.label}!</div>
                <div className="text-xs text-white/70 mt-1">{activeAlert.time} · {worker.zone}</div>
              </div>
            </div>
            <div className="bg-white/[0.04] rounded-lg p-3 mt-4 text-sm">
              <p className="font-semibold">{worker.name.split(' ')[0]} may be injured.</p>
              <p className="text-white/70 text-xs mt-0.5">Please contact the site supervisor or<br/>emergency services.</p>
            </div>
            <a href={worker.phone ? `tel:${worker.phone}` : `tel:${SUPERVISOR_PHONE}`} className="w-full bg-helmet hover:bg-yellow-400 text-neutral-900 rounded-lg py-3 mt-4 font-bold text-sm flex items-center justify-center gap-2">
              <Phone size={16} /> CALL SITE SUPERVISOR
            </a>
            <a href={`tel:${EMERGENCY_PHONE}`} className="w-full bg-red-500/10 border border-red-500/50 text-red-400 hover:bg-red-500/20 rounded-lg py-3 mt-2 font-bold text-sm flex items-center justify-center gap-2">
              <Phone size={16} /> CALL EMERGENCY SERVICES
            </a>
            <div className="flex gap-2 mt-3">
              <button onClick={() => acknowledgeAlert(activeAlert.id)} className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded-lg py-2 text-xs font-medium flex items-center justify-center gap-1.5">
                <Check size={12} /> Acknowledge
              </button>
              <button onClick={() => dismissAlert(activeAlert.id)} className="flex-1 bg-white/5 hover:bg-white/10 text-white/70 rounded-lg py-2 text-xs font-medium">
                Dismiss
              </button>
            </div>
          </Card>
        ) : (
          <Card className="col-span-4 border-green-500/40 bg-green-500/[0.07] flex flex-col items-center justify-center text-center py-12">
            <div className="bg-green-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-3">
              <Check size={28} className="text-green-400" />
            </div>
            <div className="text-lg font-bold">All clear</div>
            <p className="text-xs text-white/70 mt-1 max-w-[220px]">No active alerts for {worker.name.split(' ')[0]}. We'll notify you the moment anything changes.</p>
          </Card>
        )}

        <Card className="col-span-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">Alert History</h3>
            <Link to="/alerts" className="text-xs text-blue-400 font-medium">View All</Link>
          </div>
          {workerAlerts.length === 0 ? (
            <p className="text-xs text-white/50">No alerts yet.</p>
          ) : (
            <div className="space-y-3">
              {workerAlerts.slice(0, 5).map(a => (
                <Link key={a.id} to={`/alerts`} className={`flex items-start gap-3 hover:bg-white/5 -mx-1 px-1 py-1 rounded ${a.acknowledged ? 'opacity-60' : ''}`}>
                  <AlertIcon type={a.type} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-400' : a.severity === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>{a.label}</div>
                    <div className="text-[11px] text-white/60">{a.zone}</div>
                  </div>
                  <span className="text-[11px] text-white/50">{a.time}</span>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="bg-white/[0.04] border border-white/5 rounded-xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-white/80">
          <Info size={16} className="text-blue-400" />
          Make sure your phone is always reachable to receive important alerts and updates.
        </div>
        <Link to="/settings" className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-1.5 text-xs flex items-center gap-1.5">
          <Bell size={12} /> Manage Notifications
        </Link>
      </div>
    </DashboardLayout>
  )
}

const initials = (name) => name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase()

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

function MapStub() {
  return (
    <div className="relative h-32 rounded-lg bg-neutral-900 overflow-hidden border border-white/5">
      <svg viewBox="0 0 320 130" className="absolute inset-0 w-full h-full">
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2="320" y1={i * 22 + 8} y2={i * 22 + 8} stroke="#1f2937" />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v${i}`} y1="0" y2="130" x1={i * 28 + 8} x2={i * 28 + 8} stroke="#1f2937" />
        ))}
        <path d="M0 50 L120 58 L180 75 L320 90" stroke="#374151" strokeWidth="3" fill="none" />
        <path d="M180 0 L172 65 L160 130" stroke="#374151" strokeWidth="2.5" fill="none" />
      </svg>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute w-12 h-12 rounded-full bg-red-500/20 -top-4 -left-4 animate-pulse" />
        <MapPin size={22} className="fill-red-500 text-white relative" strokeWidth={2.5} />
      </div>
    </div>
  )
}
