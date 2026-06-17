import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Activity, Bell, Users, BarChart3, Cpu, MapPin, Settings, ChevronDown, LogOut } from 'lucide-react'
import { BrandMark } from './Brand'
import { useApp } from '../lib/AppState'

export function SidebarSupervisor({ user, onSignOut }) {
  const { alerts } = useApp()
  const unread = alerts.filter(a => !a.acknowledged && !a.dismissed).length
  return (
    <Sidebar
      brand={<BrandMark size="md" tagline theme="dark" />}
      items={[
        { to: '/dashboard', label: 'Dashboard', icon: Home },
        { to: '/monitoring', label: 'Live Monitoring', icon: Activity },
        { to: '/alerts', label: 'Alerts', icon: Bell, badge: unread || undefined },
        { to: '/workers', label: 'Workers', icon: Users },
        { to: '/reports', label: 'Reports', icon: BarChart3 },
        { to: '/devices', label: 'Devices', icon: Cpu },
        { to: '/sites', label: 'Sites', icon: MapPin },
        { to: '/settings', label: 'Settings', icon: Settings }
      ]}
      user={user}
      onSignOut={onSignOut}
    />
  )
}

export function SidebarEmergency({ user, onSignOut }) {
  const { alerts } = useApp()
  const unread = alerts.filter(a => !a.acknowledged && !a.dismissed && a.severity !== 'ok').length
  return (
    <Sidebar
      brand={<BrandMark size="md" tagline theme="dark" />}
      items={[
        { to: '/emergency', label: 'Home', icon: Home },
        { to: '/workers', label: 'My Contacts', icon: Users },
        { to: '/alerts', label: 'Alerts', icon: Bell, badge: unread || undefined },
        { to: '/monitoring', label: 'Incidents', icon: Activity },
        { to: '/sites', label: 'Location', icon: MapPin },
        { to: '/settings', label: 'Notifications', icon: Bell },
        { to: '/settings', label: 'Settings', icon: Settings }
      ]}
      user={user}
      onSignOut={onSignOut}
    />
  )
}

function Sidebar({ brand, items, user, onSignOut }) {
  const { pathname } = useLocation()
  return (
    <aside className="w-60 shrink-0 bg-neutral-900 text-white flex flex-col min-h-screen border-r border-white/5">
      <div className="px-5 pt-5 pb-6 border-b border-white/5">
        {brand}
      </div>

      <nav className="px-3 py-4 flex-1 space-y-1">
        {items.map(({ to, label, icon: Icon, badge }) => {
          const active = pathname === to || (to !== '/dashboard' && to !== '/' && pathname.startsWith(to))
          return (
            <Link
              key={label}
              to={to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${active ? 'bg-helmet text-neutral-900' : 'text-white/80 hover:bg-white/5'}`}
            >
              <Icon size={18} />
              <span className="flex-1">{label}</span>
              {badge && <span className="bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{badge}</span>}
            </Link>
          )
        })}
      </nav>

      {user && <UserMenu user={user} onSignOut={onSignOut} />}
    </aside>
  )
}

function UserMenu({ user, onSignOut }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div ref={ref} className="m-3 mt-0 relative">
      {open && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-neutral-800 border border-white/10 rounded-lg shadow-xl overflow-hidden">
          <Link to="/settings" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm hover:bg-white/5">Account settings</Link>
          <button onClick={onSignOut} className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/5 text-red-400">
            <LogOut size={14} /> Sign out
          </button>
        </div>
      )}
      <button onClick={() => setOpen(o => !o)} className="w-full p-3 bg-white/5 hover:bg-white/10 rounded-xl flex items-center gap-3">
        <img src={user.avatar} className="w-9 h-9 rounded-full object-cover bg-neutral-700" alt="" />
        <div className="flex-1 min-w-0 text-left">
          <div className="text-sm font-semibold truncate">{user.name}</div>
          <div className="text-[11px] text-white/60">{user.role}</div>
        </div>
        <ChevronDown size={16} className="text-white/60" />
      </button>
    </div>
  )
}
