import { Link } from 'react-router-dom'
import { Cpu, BatteryCharging, Wifi, WifiOff } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { useApp } from '../../lib/AppState'
import { useLiveSensors } from '../../lib/useLiveSensors'

export default function DevicesPage() {
  useLiveSensors()
  const { workers } = useApp()
  const online = workers.filter(w => w.online).length
  const lowBattery = workers.filter(w => w.sensors.batteryPct < 30).length

  return (
    <DashboardLayout title="Devices" subtitle="One helmet device per worker">
      <div className="grid grid-cols-3 gap-4">
        <Stat icon={<Cpu size={18} />} label="Total Devices" value={workers.length} />
        <Stat icon={<Wifi size={18} className="text-green-400" />} label="Online" value={online} sub={`${workers.length - online} offline`} />
        <Stat icon={<BatteryCharging size={18} className="text-yellow-400" />} label="Low Battery" value={lowBattery} sub="< 30%" />
      </div>

      <div className="bg-neutral-800/60 border border-white/5 rounded-xl overflow-hidden">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-3 px-4 py-3 text-[10px] uppercase tracking-wide text-white/50 border-b border-white/5">
          <span>Device / Worker</span><span>Status</span><span>Battery</span><span>Zone</span><span>Last reading</span>
        </div>
        <div className="divide-y divide-white/5">
          {workers.map(w => (
            <Link key={w.id} to={`/workers/${w.id}`} className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-3 px-4 py-3 items-center text-sm hover:bg-white/5">
              <div className="flex items-center gap-3">
                <div className="bg-helmet/15 w-9 h-9 rounded-lg flex items-center justify-center text-helmet"><Cpu size={16} /></div>
                <div>
                  <div className="font-medium">DEV-{w.id.slice(-3)}</div>
                  <div className="text-[10px] text-white/50">{w.name}</div>
                </div>
              </div>
              <span className={`text-xs flex items-center gap-1.5 ${w.online ? 'text-green-400' : 'text-white/40'}`}>
                {w.online ? <Wifi size={12} /> : <WifiOff size={12} />}
                {w.online ? 'Online' : 'Offline'}
              </span>
              <span className="text-xs flex items-center gap-1"><BatteryCharging size={12} className={w.sensors.batteryPct > 30 ? 'text-green-400' : 'text-red-400'} /> {w.sensors.batteryPct}%</span>
              <span className="text-xs text-white/70">{w.zone}</span>
              <span className="text-xs text-white/50">just now</span>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

function Stat({ icon, label, value, sub }) {
  return (
    <div className="bg-neutral-800/60 border border-white/5 rounded-xl p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs text-white/60">{label}</div>
        <div className="bg-white/5 w-9 h-9 rounded-lg flex items-center justify-center">{icon}</div>
      </div>
      <div className="text-3xl font-extrabold mt-1">{value}</div>
      {sub && <div className="text-xs text-white/50 mt-1">{sub}</div>}
    </div>
  )
}
