import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, RotateCcw } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { ConfirmDialog } from '../../components/Modal'
import { useApp } from '../../lib/AppState'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { settings, updateSettings, signOut, resetDemo, session } = useApp()
  const [resetting, setResetting] = useState(false)

  const setNotif = (key, value) => updateSettings({ notifications: { ...settings.notifications, [key]: value } })

  return (
    <DashboardLayout title="Settings" subtitle="Personal preferences and demo controls">
      <div className="grid grid-cols-2 gap-4">
        <Card title="Notifications">
          <p className="text-xs text-white/60 mb-4">Choose which alerts you want to be notified about.</p>
          <Toggle label="Critical alerts" sub="Impact, fall, immediate danger" checked={settings.notifications.critical} onChange={v => setNotif('critical', v)} />
          <Toggle label="Warning alerts" sub="Elevated temperature, gas, heart rate" checked={settings.notifications.warning} onChange={v => setNotif('warning', v)} />
          <Toggle label="OK / status updates" sub="Routine sensor confirmations" checked={settings.notifications.ok} onChange={v => setNotif('ok', v)} />
          <Toggle label="Daily digest email" sub="Sent every morning at 8 AM" checked={settings.notifications.dailyDigest} onChange={v => setNotif('dailyDigest', v)} />
        </Card>

        <Card title="Account">
          <p className="text-xs text-white/60 mb-4">Signed in as <span className="text-white">{session.name}</span> ({session.role || 'guest'}).</p>
          <button
            onClick={() => { signOut(); navigate('/') }}
            className="w-full bg-white/5 hover:bg-white/10 rounded-lg px-3 py-2.5 text-sm flex items-center justify-center gap-2"
          >
            <LogOut size={14} /> Sign out
          </button>
        </Card>

        <Card title="Demo data">
          <p className="text-xs text-white/60 mb-4">All workers, alerts, sites, and settings are stored in your browser via localStorage. Reset puts everything back to the seeded demo state.</p>
          <button
            onClick={() => setResetting(true)}
            className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg px-3 py-2.5 text-sm flex items-center justify-center gap-2"
          >
            <RotateCcw size={14} /> Reset demo data
          </button>
        </Card>

        <Card title="About">
          <p className="text-sm text-white/80">SightSaver — Smart Helmet Monitoring</p>
          <p className="text-xs text-white/60 mt-1">UI/UX prototype with full local state. Sensor values are simulated; no IoT hardware required.</p>
        </Card>
      </div>

      <ConfirmDialog
        open={resetting}
        onClose={() => setResetting(false)}
        onConfirm={resetDemo}
        title="Reset demo data?"
        message="This wipes any workers, alerts, or sites you've added and restores the original demo. You'll stay signed in."
        confirmLabel="Reset"
      />
    </DashboardLayout>
  )
}

function Card({ title, children }) {
  return (
    <div className="bg-neutral-800/60 border border-white/5 rounded-xl p-5">
      <h3 className="text-sm font-semibold mb-2">{title}</h3>
      {children}
    </div>
  )
}

function Toggle({ label, sub, checked, onChange }) {
  return (
    <label className="flex items-start justify-between gap-3 py-2.5 cursor-pointer">
      <div className="flex-1">
        <div className="text-sm font-medium">{label}</div>
        {sub && <div className="text-xs text-white/50">{sub}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition shrink-0 ${checked ? 'bg-helmet' : 'bg-white/10'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${checked ? 'translate-x-4' : ''}`} />
      </button>
    </label>
  )
}
