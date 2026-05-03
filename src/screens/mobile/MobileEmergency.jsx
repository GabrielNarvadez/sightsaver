import { Menu, Bell, AlertTriangle, Phone, MapPin, Heart, Home, History, Users, MoreHorizontal, Maximize2 } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { StatusPill } from '../../components/StatusPill'
import { useLiveSensors } from '../../lib/useLiveSensors'

export default function MobileEmergency() {
  const [params] = useSearchParams()
  const workers = useLiveSensors()
  const workerId = params.get('worker') || 'WKR-2024-001'
  const worker = workers.find(w => w.id === workerId) || workers[0]

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <div className="bg-white px-5 pt-3 pb-2 flex items-center justify-between text-[13px] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-1.5"><Bars /> <Wifi /> <Battery /></span>
      </div>

      <header className="bg-white px-5 pt-2 pb-3 flex items-center justify-between">
        <button className="text-neutral-700"><Menu size={24} /></button>
        <h1 className="text-base font-semibold text-neutral-900">Emergency Contact</h1>
        <button className="relative text-neutral-700">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
        </button>
      </header>

      <div className="px-4 pb-24 space-y-4">
        {/* Impact alert banner */}
        <section className="bg-red-500 text-white rounded-2xl p-4 flex items-center gap-3">
          <div className="bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center">
            <AlertTriangle size={22} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm tracking-wide">IMPACT DETECTED!</div>
            <div className="text-xs opacity-90 mt-0.5">{worker.name}</div>
            <div className="text-[11px] opacity-80">{worker.zone}</div>
          </div>
          <div className="text-xs opacity-90 self-start">10:32 AM</div>
        </section>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-helmet text-neutral-900 rounded-xl py-3 flex items-center justify-center gap-2 font-semibold text-sm shadow">
            <Phone size={16} /> CALL WORKER
          </button>
          <button className="bg-white border border-neutral-200 text-neutral-900 rounded-xl py-3 flex items-center justify-center gap-2 font-semibold text-sm">
            <MapPin size={16} /> VIEW LOCATION
          </button>
        </div>

        {/* Worker info */}
        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-3">Worker Information</h3>
          <div className="flex items-center gap-3">
            <img src={worker.photo} alt={worker.name} className="w-14 h-14 rounded-full object-cover bg-neutral-200" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-neutral-900 truncate">{worker.name}</div>
                <StatusPill status="online" />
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
        </section>

        {/* Incident details */}
        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-3">Incident Details</h3>
          <div className="grid grid-cols-2 gap-y-3 gap-x-2">
            <Field label="Impact Force" value="78 g" />
            <Field label="Status" value={<span className="text-red-600 font-semibold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500"/>CRITICAL</span>} />
            <Field label="Time" value="10:32 AM" />
            <Field label="Date" value="May 20, 2026" />
          </div>
        </section>

        {/* Live location */}
        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-3">Live Location</h3>
          <MapStub />
        </section>
      </div>

      <BottomNavEmergency active="home" />
    </div>
  )
}

function Field({ label, value }) {
  return (
    <div>
      <div className="text-[11px] text-neutral-500 mb-0.5">{label}</div>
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

function BottomNavEmergency({ active }) {
  const items = [
    { id: 'home', label: 'Home', icon: Home, to: '/m/emergency' },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle, to: '/m/emergency' },
    { id: 'contacts', label: 'Contacts', icon: Phone, to: '/m/emergency' },
    { id: 'history', label: 'History', icon: History, to: '/m/emergency' },
    { id: 'more', label: 'More', icon: MoreHorizontal, to: '/m/emergency' }
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-2 pt-1.5 pb-5 max-w-[420px] mx-auto">
      <div className="flex items-center justify-around">
        {items.map(({ id, label, icon: Icon, to }) => {
          const isActive = id === active
          return (
            <Link key={id} to={to} className={`flex flex-col items-center gap-0.5 px-2 py-1 ${isActive ? 'text-helmet' : 'text-neutral-500'}`}>
              <Icon size={20} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

function Bars() { return <svg width="16" height="11" viewBox="0 0 16 11"><rect x="0" y="6" width="3" height="5" rx="0.5" fill="#0a0a0a"/><rect x="4" y="4" width="3" height="7" rx="0.5" fill="#0a0a0a"/><rect x="8" y="2" width="3" height="9" rx="0.5" fill="#0a0a0a"/><rect x="12" y="0" width="3" height="11" rx="0.5" fill="#0a0a0a"/></svg> }
function Wifi() { return <svg width="14" height="11" viewBox="0 0 14 11" fill="#0a0a0a"><path d="M7 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-3.5-3a4.5 4.5 0 017 0l-1 1a3.1 3.1 0 00-5 0l-1-1zM0 3.5a9 9 0 0114 0l-1 1a7.6 7.6 0 00-12 0l-1-1z"/></svg> }
function Battery() { return <svg width="22" height="11" viewBox="0 0 22 11"><rect x="0.5" y="0.5" width="19" height="10" rx="2" fill="none" stroke="#0a0a0a"/><rect x="2" y="2" width="16" height="7" rx="1" fill="#0a0a0a"/><rect x="20" y="3.5" width="1.5" height="4" rx="0.5" fill="#0a0a0a"/></svg> }
