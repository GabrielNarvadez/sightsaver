import { Link, useLocation } from 'react-router-dom'
import { Home, Activity, Bell, Users, BarChart3, Cpu, MapPin, Settings, ChevronDown } from 'lucide-react'
import { BrandMark } from './Brand'

export function SidebarSupervisor({ user }) {
  return (
    <Sidebar
      brand={<BrandMark size="md" tagline theme="dark" />}
      items={[
        { to: '/dashboard', label: 'Dashboard', icon: Home },
        { to: '/dashboard', label: 'Live Monitoring', icon: Activity },
        { to: '/dashboard', label: 'Alerts', icon: Bell, badge: 3 },
        { to: '/dashboard', label: 'Workers', icon: Users },
        { to: '/dashboard', label: 'Reports', icon: BarChart3 },
        { to: '/dashboard', label: 'Devices', icon: Cpu },
        { to: '/dashboard', label: 'Sites', icon: MapPin },
        { to: '/dashboard', label: 'Settings', icon: Settings }
      ]}
      activeLabel="Dashboard"
      user={user}
    />
  )
}

export function SidebarEmergency({ user }) {
  return (
    <Sidebar
      brand={<BrandMark size="md" tagline theme="dark" />}
      items={[
        { to: '/emergency', label: 'Home', icon: Home },
        { to: '/emergency', label: 'My Contacts', icon: Users },
        { to: '/emergency', label: 'Alerts', icon: Bell, badge: 2 },
        { to: '/emergency', label: 'Incidents', icon: Activity },
        { to: '/emergency', label: 'Location', icon: MapPin },
        { to: '/emergency', label: 'Notifications', icon: Bell },
        { to: '/emergency', label: 'Settings', icon: Settings }
      ]}
      activeLabel="Home"
      user={user}
    />
  )
}

function Sidebar({ brand, items, activeLabel, user }) {
  return (
    <aside className="w-60 shrink-0 bg-neutral-900 text-white flex flex-col min-h-screen">
      <div className="px-5 pt-5 pb-6 border-b border-white/5">
        {brand}
      </div>

      <nav className="px-3 py-4 flex-1 space-y-1">
        {items.map(({ to, label, icon: Icon, badge }) => {
          const active = label === activeLabel
          return (
            <Link key={label} to={to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${active ? 'bg-helmet text-neutral-900' : 'text-white/80 hover:bg-white/5'}`}>
              <Icon size={18} />
              <span className="flex-1">{label}</span>
              {badge && <span className="bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{badge}</span>}
            </Link>
          )
        })}
      </nav>

      {user && (
        <div className="m-3 mt-0 p-3 bg-white/5 rounded-xl flex items-center gap-3">
          <img src={user.avatar} className="w-9 h-9 rounded-full object-cover bg-neutral-700" />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{user.name}</div>
            <div className="text-[11px] text-white/60">{user.role}</div>
          </div>
          <ChevronDown size={16} className="text-white/60" />
        </div>
      )}
    </aside>
  )
}
