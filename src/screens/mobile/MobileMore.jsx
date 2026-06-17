import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, RotateCcw, Bell, MapPin, Cpu, BarChart3, ChevronRight } from 'lucide-react'
import { MobileHeader, BottomNav } from '../../components/MobileShell'
import { ConfirmDialog } from '../../components/Modal'
import { useApp } from '../../lib/AppState'

export default function MobileMore() {
  const navigate = useNavigate()
  const { settings, updateSettings, signOut, resetDemo, session, sites, workers, alerts } = useApp()
  useEffect(() => { if (!session.role) navigate('/', { replace: true }) }, [session.role, navigate])

  const [resetting, setResetting] = useState(false)
  const setNotif = (key, value) => updateSettings({ notifications: { ...settings.notifications, [key]: value } })

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <MobileHeader title="More" subtitle={session.name || ''} />

      <div className="px-4 pb-24 pt-2 space-y-4">
        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-2">Stats</h3>
          <div className="grid grid-cols-3 gap-2">
            <Stat label="Workers" value={workers.length} />
            <Stat label="Sites" value={sites.length} />
            <Stat label="Alerts" value={alerts.filter(a => !a.dismissed).length} />
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-neutral-900 mb-3">Notifications</h3>
          <Toggle label="Critical" sub="Impact, fall, immediate danger" checked={settings.notifications.critical} onChange={v => setNotif('critical', v)} />
          <Toggle label="Warning" sub="Temperature, gas, heart rate" checked={settings.notifications.warning} onChange={v => setNotif('warning', v)} />
          <Toggle label="OK / status" checked={settings.notifications.ok} onChange={v => setNotif('ok', v)} />
          <Toggle label="Daily digest" checked={settings.notifications.dailyDigest} onChange={v => setNotif('dailyDigest', v)} />
        </section>

        <section className="bg-white rounded-2xl divide-y divide-neutral-100">
          <Row icon={<MapPin size={16} />} label="Sites & Zones" onClick={() => navigate('/sites')} />
          <Row icon={<Cpu size={16} />} label="Devices" onClick={() => navigate('/devices')} />
          <Row icon={<BarChart3 size={16} />} label="Reports" onClick={() => navigate('/reports')} />
          <Row icon={<Bell size={16} />} label="Open full settings" onClick={() => navigate('/settings')} />
        </section>

        <section className="bg-white rounded-2xl p-2 divide-y divide-neutral-100">
          <button onClick={() => setResetting(true)} className="w-full flex items-center justify-between gap-2 px-3 py-3 text-sm text-red-600">
            <span className="flex items-center gap-2"><RotateCcw size={16} /> Reset demo data</span>
            <ChevronRight size={14} className="text-neutral-300" />
          </button>
          <button onClick={() => { signOut(); navigate('/') }} className="w-full flex items-center justify-between gap-2 px-3 py-3 text-sm text-red-600">
            <span className="flex items-center gap-2"><LogOut size={16} /> Sign out</span>
            <ChevronRight size={14} className="text-neutral-300" />
          </button>
        </section>
      </div>

      <BottomNav role="supervisor" />

      <ConfirmDialog
        open={resetting}
        onClose={() => setResetting(false)}
        onConfirm={resetDemo}
        title="Reset demo data?"
        message="Wipes any workers, alerts, or sites you've added and restores the seed data."
        confirmLabel="Reset"
      />
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="bg-neutral-50 rounded-lg p-2.5 text-center">
      <div className="text-2xl font-extrabold text-neutral-900 leading-none">{value}</div>
      <div className="text-[10px] text-neutral-500 mt-1">{label}</div>
    </div>
  )
}

function Toggle({ label, sub, checked, onChange }) {
  return (
    <label className="flex items-start justify-between gap-3 py-2.5 cursor-pointer">
      <div className="flex-1">
        <div className="text-sm font-medium text-neutral-900">{label}</div>
        {sub && <div className="text-xs text-neutral-500">{sub}</div>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition shrink-0 ${checked ? 'bg-helmet' : 'bg-neutral-200'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-4' : ''}`} />
      </button>
    </label>
  )
}

function Row({ icon, label, onClick }) {
  return (
    <button onClick={onClick} className="w-full flex items-center justify-between gap-2 px-3 py-3 text-sm text-neutral-800">
      <span className="flex items-center gap-2">{icon} {label}</span>
      <ChevronRight size={14} className="text-neutral-300" />
    </button>
  )
}
