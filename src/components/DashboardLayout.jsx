import { useEffect, useState, useRef } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { Bell, Building2, ChevronDown, Calendar, Search } from 'lucide-react'
import { SidebarSupervisor, SidebarEmergency } from './Sidebar'
import { useApp } from '../lib/AppState'
import { SUPERVISOR_AVATAR, EMERGENCY_AVATAR } from '../lib/demoData'
import { AlertIcon } from './AlertIcon'

export function DashboardLayout({ children, title, subtitle, actions, role = 'supervisor' }) {
  const navigate = useNavigate()
  const { session, signOut } = useApp()

  // Guard: if no session, bounce to login.
  useEffect(() => {
    if (!session.role) navigate('/', { replace: true })
  }, [session.role, navigate])

  const user = role === 'supervisor'
    ? { name: session.name || 'Supervisor', role: 'Supervisor', avatar: SUPERVISOR_AVATAR }
    : { name: session.name || 'Emergency Contact', role: 'Emergency Contact', avatar: EMERGENCY_AVATAR }

  const Sidebar = role === 'supervisor' ? SidebarSupervisor : SidebarEmergency

  return (
    <div className="flex min-h-screen bg-neutral-900 text-white">
      <Sidebar user={user} onSignOut={() => { signOut(); navigate('/') }} />
      <main className="flex-1 px-8 py-6 space-y-6 overflow-x-hidden">
        <TopBar title={title} subtitle={subtitle} actions={actions} />
        {children}
      </main>
    </div>
  )
}

function TopBar({ title, subtitle, actions }) {
  const { sites, settings, updateSettings, alerts, acknowledgeAll } = useApp()
  const [siteOpen, setSiteOpen] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const siteRef = useRef(null)
  const bellRef = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (siteRef.current && !siteRef.current.contains(e.target)) setSiteOpen(false)
      if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  const selected = sites.find(s => s.id === settings.selectedSiteId)
  const siteLabel = settings.selectedSiteId === 'all' ? 'All Sites' : (selected?.name?.split('—')[0]?.trim() || 'All Sites')
  const unread = alerts.filter(a => !a.acknowledged && !a.dismissed)

  return (
    <div className="flex items-start justify-between gap-6 flex-wrap">
      <div>
        {title && <h1 className="text-xl font-bold">{title}</h1>}
        {subtitle && <p className="text-white/60 text-sm">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {actions}

        {/* Site picker */}
        <div ref={siteRef} className="relative">
          <button onClick={() => setSiteOpen(o => !o)} className="bg-white/5 hover:bg-white/10 rounded-lg px-3 py-2 flex items-center gap-2 text-sm">
            <Building2 size={14} />
            <span>{siteLabel}</span>
            <ChevronDown size={14} className="text-white/60" />
          </button>
          {siteOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-neutral-800 border border-white/10 rounded-lg shadow-xl z-30 overflow-hidden">
              <button
                onClick={() => { updateSettings({ selectedSiteId: 'all' }); setSiteOpen(false) }}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-white/5 ${settings.selectedSiteId === 'all' ? 'bg-white/5' : ''}`}
              >All Sites</button>
              {sites.map(s => (
                <button
                  key={s.id}
                  onClick={() => { updateSettings({ selectedSiteId: s.id }); setSiteOpen(false) }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-white/5 ${settings.selectedSiteId === s.id ? 'bg-white/5' : ''}`}
                >{s.name}</button>
              ))}
            </div>
          )}
        </div>

        <button className="bg-white/5 rounded-lg px-3 py-2 flex items-center gap-2 text-sm">
          <Calendar size={14} />
          <span>{today}</span>
        </button>

        {/* Bell dropdown */}
        <div ref={bellRef} className="relative">
          <button onClick={() => setBellOpen(o => !o)} className="relative bg-white/5 hover:bg-white/10 rounded-lg w-9 h-9 flex items-center justify-center">
            <Bell size={18} />
            {unread.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{unread.length}</span>
            )}
          </button>
          {bellOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-neutral-800 border border-white/10 rounded-lg shadow-xl z-30 overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <span className="text-sm font-semibold">Notifications</span>
                {unread.length > 0 && (
                  <button onClick={() => acknowledgeAll()} className="text-xs text-blue-400 font-medium">Mark all read</button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-white/5">
                {unread.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-white/50">All caught up</div>
                ) : unread.map(a => (
                  <Link
                    key={a.id}
                    to={a.workerId ? `/workers/${a.workerId}` : '/alerts'}
                    onClick={() => setBellOpen(false)}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-white/5"
                  >
                    <AlertIcon type={a.type} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-400' : a.severity === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>{a.label}</div>
                      <div className="text-[11px] text-white/60">{a.worker} • {a.zone} • {a.time}</div>
                    </div>
                  </Link>
                ))}
              </div>
              <Link to="/alerts" onClick={() => setBellOpen(false)} className="block px-4 py-2.5 text-center text-xs text-blue-400 font-medium border-t border-white/10 hover:bg-white/5">View all alerts</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-start justify-between gap-4 flex-wrap">
      <div>
        <h1 className="text-xl font-bold">{title}</h1>
        {subtitle && <p className="text-white/60 text-sm">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

export function SearchBar({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="relative">
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-white/5 border border-white/10 focus:border-helmet/60 outline-none rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-white/40 w-64"
      />
    </div>
  )
}
