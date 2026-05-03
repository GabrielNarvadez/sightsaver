import { Bell, ChevronDown, Heart, Thermometer, Droplets, Wind, BatteryFull, MapPin, Phone, AlertTriangle, Maximize2, Info } from 'lucide-react'
import { SidebarEmergency } from '../../components/Sidebar'
import { AlertIcon } from '../../components/AlertIcon'
import { useLiveSensors } from '../../lib/useLiveSensors'
import { initialAlerts, EMERGENCY_CONTACT } from '../../lib/demoData'

const EMERGENCY_USER = {
  name: EMERGENCY_CONTACT.name,
  role: 'Emergency Contact',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces'
}

export default function WebEmergency() {
  const workers = useLiveSensors()
  const worker = workers[0] // Juan Dela Cruz

  return (
    <div className="flex min-h-screen bg-neutral-900 text-white">
      <SidebarEmergency user={EMERGENCY_USER} />
      <main className="flex-1 px-8 py-6 space-y-6">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <h1 className="text-xl font-bold">Welcome, Maria!</h1>
            <p className="text-white/60 text-sm">Stay updated with the safety of your worker.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-2 flex items-center gap-2 text-sm">
              <span className="w-5 h-5 rounded-full bg-helmet/20 text-helmet text-[10px] font-bold flex items-center justify-center">JD</span>
              <span>Juan Dela Cruz (Worker)</span>
              <ChevronDown size={14} className="text-white/60" />
            </button>
            <button className="relative bg-white/5 rounded-lg w-9 h-9 flex items-center justify-center">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4">
          {/* Worker Status */}
          <Card className="col-span-5">
            <h3 className="text-sm font-semibold mb-4">Worker Status</h3>
            <div className="flex items-center gap-3 mb-5">
              <img src={worker.photo} alt={worker.name} className="w-14 h-14 rounded-full object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-lg">{worker.name}</span>
                  <span className="bg-green-500/15 text-green-400 text-[10px] font-semibold px-2 py-0.5 rounded">ONLINE</span>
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
                <button className="mt-3 bg-white/10 hover:bg-white/20 text-xs rounded-md px-3 py-1.5 flex items-center justify-center gap-1.5">
                  <MapPin size={12} /> View on Map
                </button>
              </div>
            </div>
          </Card>

          {/* Active Alert */}
          <Card className="col-span-4 border-red-500/40 bg-red-500/[0.07]">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">Active Alert</span>
            <div className="flex items-start gap-3 mt-3">
              <div className="bg-red-500/20 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                <AlertTriangle size={26} className="text-red-400" />
              </div>
              <div className="flex-1">
                <div className="text-2xl font-extrabold">Impact Detected!</div>
                <div className="text-xs text-white/70 mt-1">Time: 10:32 AM • May 20, 2026</div>
                <div className="text-xs text-white/70">Location: {worker.zone}</div>
              </div>
            </div>
            <div className="bg-white/[0.04] rounded-lg p-3 mt-4 text-sm">
              <p className="font-semibold">Juan may be injured.</p>
              <p className="text-white/70 text-xs mt-0.5">Please contact the site supervisor or<br/>emergency services.</p>
            </div>
            <button className="w-full bg-helmet text-neutral-900 rounded-lg py-3 mt-4 font-bold text-sm flex items-center justify-center gap-2">
              <Phone size={16} /> CALL SITE SUPERVISOR
            </button>
            <button className="w-full bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg py-3 mt-2 font-bold text-sm flex items-center justify-center gap-2">
              <Phone size={16} /> CALL EMERGENCY SERVICES
            </button>
          </Card>

          {/* Alert History */}
          <Card className="col-span-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">Alert History</h3>
              <button className="text-xs text-blue-400 font-medium">View All</button>
            </div>
            <div className="space-y-3">
              {initialAlerts.map(a => (
                <div key={a.id} className="flex items-start gap-3">
                  <AlertIcon type={a.type} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-400' : a.severity === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>{a.label}</div>
                    <div className="text-[11px] text-white/60">{a.zone}</div>
                  </div>
                  <span className="text-[11px] text-white/50">{a.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Footer notice */}
        <div className="bg-white/[0.04] border border-white/5 rounded-xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-white/80">
            <Info size={16} className="text-blue-400" />
            Make sure your phone is always reachable to receive important alerts and updates.
          </div>
          <button className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-1.5 text-xs flex items-center gap-1.5">
            <Bell size={12} /> Manage Notifications
          </button>
        </div>
      </main>
    </div>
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
