import { Menu, Bell, ChevronRight, ChevronDown, Home, Users, AlertTriangle, BarChart3, MoreHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandMark } from '../../components/Brand'
import { StatusPill, StatusDot } from '../../components/StatusPill'
import { Donut } from '../../components/Donut'
import { useLiveSensors } from '../../lib/useLiveSensors'

export default function MobileSupervisor() {
  const workers = useLiveSensors()
  const counts = workers.reduce((a, w) => { a[w.status] = (a[w.status] || 0) + 1; return a }, {})
  const safe = counts.safe || 0
  const warning = counts.warning || 0
  const critical = counts.critical || 0
  const offline = counts.offline || 0
  const total = workers.length

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      {/* Status bar spacer */}
      <div className="bg-white px-5 pt-3 pb-2 flex items-center justify-between text-[13px] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-1.5">
          <Bars /> <Wifi /> <Battery />
        </span>
      </div>

      {/* App header */}
      <header className="bg-white px-5 pt-2 pb-3 flex items-center justify-between">
        <button className="text-neutral-700"><Menu size={24} /></button>
        <div className="text-center">
          <BrandMark size="md" theme="light" />
          <div className="text-[11px] text-neutral-500 mt-0.5">Supervisor Dashboard</div>
        </div>
        <button className="relative text-neutral-700">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
        </button>
      </header>

      <div className="px-4 pb-24 space-y-4">
        {/* Site Overview (dark card) */}
        <section className="bg-neutral-900 rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Site Overview</h2>
            <button className="bg-neutral-800 text-xs rounded-lg px-2.5 py-1.5 flex items-center gap-1">
              All Sites <ChevronDown size={14} />
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <Stat value={total} label="Workers On Site" tone="green" />
            <Stat value={critical} label="Active Alerts" tone="red" />
            <Stat value={safe} label="Safe Workers" tone="green" />
            <Stat value={offline} label="Offline Workers" tone="white" />
          </div>
        </section>

        {/* Live Status Overview */}
        <section className="bg-white rounded-2xl p-4">
          <Header title="Live Status Overview" link="View All" />
          <div className="flex items-center gap-4 mt-3">
            <div className="relative">
              <Donut
                size={130}
                stroke={14}
                segments={[
                  { value: safe, color: '#22c55e' },
                  { value: warning, color: '#eab308' },
                  { value: critical, color: '#ef4444' }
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

        {/* Live Monitoring */}
        <section className="bg-white rounded-2xl p-4">
          <Header title="Live Monitoring" link="View All" />
          <div className="mt-2 divide-y divide-neutral-100">
            {workers.slice(0, 4).map((w) => (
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

      <BottomNav active="dashboard" />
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

function Header({ title, link }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
      {link && <button className="text-xs text-blue-600 font-medium">{link}</button>}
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

export function BottomNav({ active }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, to: '/m' },
    { id: 'workers', label: 'Workers', icon: Users, to: '/m' },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle, to: '/m' },
    { id: 'reports', label: 'Reports', icon: BarChart3, to: '/m' },
    { id: 'more', label: 'More', icon: MoreHorizontal, to: '/m' }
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
