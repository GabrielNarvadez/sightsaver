import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, Bell, Home, Users, AlertTriangle, BarChart3, MoreHorizontal, Phone, History, X, LogOut, Settings, MapPin } from 'lucide-react'
import { BrandMark } from './Brand'
import { AlertIcon } from './AlertIcon'
import { useApp } from '../lib/AppState'

export function MobileHeader({ title, subtitle, role = 'supervisor' }) {
  const { alerts, signOut } = useApp()
  const navigate = useNavigate()
  const [bellOpen, setBellOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const bellRef = useRef(null)

  useEffect(() => {
    const onClick = (e) => { if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const unread = alerts.filter(a => !a.acknowledged && !a.dismissed)

  return (
    <>
      <div className="bg-white px-5 pt-3 pb-2 flex items-center justify-between text-[13px] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-1.5"><Bars /> <Wifi /> <Battery /></span>
      </div>

      <header className="bg-white px-5 pt-2 pb-3 flex items-center justify-between">
        <button onClick={() => setMenuOpen(true)} className="text-neutral-700"><Menu size={24} /></button>
        <div className="text-center min-w-0">
          {title ? (
            <>
              <div className="text-base font-semibold text-neutral-900 truncate">{title}</div>
              {subtitle && <div className="text-[11px] text-neutral-500 mt-0.5 truncate">{subtitle}</div>}
            </>
          ) : (
            <>
              <BrandMark size="md" theme="light" />
              <div className="text-[11px] text-neutral-500 mt-0.5">{role === 'emergency' ? 'Emergency Contact' : 'Supervisor Dashboard'}</div>
            </>
          )}
        </div>
        <div ref={bellRef} className="relative">
          <button onClick={() => setBellOpen(o => !o)} className="text-neutral-700">
            <Bell size={22} />
            {unread.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{unread.length}</span>
            )}
          </button>
          {bellOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-neutral-200 rounded-xl shadow-2xl z-30 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-neutral-100 text-xs font-semibold text-neutral-700">Notifications</div>
              {unread.length === 0 ? (
                <div className="p-4 text-center text-xs text-neutral-500">All caught up</div>
              ) : unread.slice(0, 5).map(a => (
                <Link key={a.id} to="/m/alerts" onClick={() => setBellOpen(false)} className="flex items-start gap-2.5 px-4 py-2.5 hover:bg-neutral-50">
                  <AlertIcon type={a.type} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-600' : a.severity === 'warning' ? 'text-yellow-700' : 'text-green-700'}`}>{a.label}</div>
                    <div className="text-[11px] text-neutral-500 truncate">{a.worker} · {a.zone}</div>
                  </div>
                </Link>
              ))}
              <Link to="/m/alerts" onClick={() => setBellOpen(false)} className="block text-center text-xs text-blue-600 font-medium py-2 border-t border-neutral-100 hover:bg-neutral-50">View all</Link>
            </div>
          )}
        </div>
      </header>

      {menuOpen && <SideMenu onClose={() => setMenuOpen(false)} onSignOut={() => { signOut(); navigate('/') }} />}
    </>
  )
}

function SideMenu({ onClose, onSignOut }) {
  const items = [
    { to: '/m', label: 'Dashboard', icon: Home },
    { to: '/m/workers', label: 'Workers', icon: Users },
    { to: '/m/alerts', label: 'Alerts', icon: AlertTriangle },
    { to: '/m/more', label: 'Settings', icon: Settings }
  ]
  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col">
        <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
          <BrandMark size="sm" theme="light" />
          <button onClick={onClose} className="text-neutral-500"><X size={20} /></button>
        </div>
        <nav className="flex-1 px-3 py-3 space-y-1">
          {items.map(({ to, label, icon: Icon }) => (
            <Link key={label} to={to} onClick={onClose} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-100">
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
        <button onClick={onSignOut} className="m-3 flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg">
          <LogOut size={16} /> Sign out
        </button>
      </div>
    </div>
  )
}

export function BottomNav({ role = 'supervisor' }) {
  const { pathname } = useLocation()
  const items = role === 'emergency'
    ? [
      { to: '/m/emergency', label: 'Home', icon: Home },
      { to: '/m/alerts', label: 'Alerts', icon: AlertTriangle },
      { to: '/m/workers', label: 'Workers', icon: Users },
      { to: '/m/more', label: 'More', icon: MoreHorizontal }
    ]
    : [
      { to: '/m', label: 'Dashboard', icon: Home },
      { to: '/m/workers', label: 'Workers', icon: Users },
      { to: '/m/alerts', label: 'Alerts', icon: AlertTriangle },
      { to: '/m/more', label: 'More', icon: MoreHorizontal }
    ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-2 pt-1.5 pb-5 max-w-[420px] mx-auto">
      <div className="flex items-center justify-around">
        {items.map(({ to, label, icon: Icon }) => {
          const active = pathname === to
          return (
            <Link key={label} to={to} className={`flex flex-col items-center gap-0.5 px-2 py-1 ${active ? 'text-helmet' : 'text-neutral-500'}`}>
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
