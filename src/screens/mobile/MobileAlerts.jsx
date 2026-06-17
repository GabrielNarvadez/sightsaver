import { useState, useMemo, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Check, X } from 'lucide-react'
import { MobileHeader, BottomNav } from '../../components/MobileShell'
import { AlertIcon } from '../../components/AlertIcon'
import { useApp } from '../../lib/AppState'

export default function MobileAlerts() {
  const navigate = useNavigate()
  const { alerts, acknowledgeAlert, dismissAlert, session } = useApp()
  useEffect(() => { if (!session.role) navigate('/', { replace: true }) }, [session.role, navigate])

  const [tab, setTab] = useState('open')
  const filtered = useMemo(() => {
    if (tab === 'open') return alerts.filter(a => !a.acknowledged && !a.dismissed)
    if (tab === 'ack')  return alerts.filter(a => a.acknowledged)
    if (tab === 'all')  return alerts
    return alerts
  }, [alerts, tab])

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      <MobileHeader title="Alerts" subtitle={`${filtered.length} ${tab === 'open' ? 'open' : tab === 'ack' ? 'acknowledged' : 'total'}`} />

      <div className="px-4 pb-24 pt-2 space-y-3">
        <div className="bg-white rounded-xl p-1 grid grid-cols-3 text-xs font-medium">
          <button onClick={() => setTab('open')} className={`rounded-lg py-2 ${tab === 'open' ? 'bg-helmet text-neutral-900' : 'text-neutral-600'}`}>Open</button>
          <button onClick={() => setTab('ack')}  className={`rounded-lg py-2 ${tab === 'ack' ? 'bg-helmet text-neutral-900' : 'text-neutral-600'}`}>Acknowledged</button>
          <button onClick={() => setTab('all')}  className={`rounded-lg py-2 ${tab === 'all' ? 'bg-helmet text-neutral-900' : 'text-neutral-600'}`}>All</button>
        </div>

        <section className="bg-white rounded-2xl divide-y divide-neutral-100">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-sm text-neutral-500">No alerts here.</div>
          ) : filtered.map(a => (
            <div key={a.id} className={`flex items-start gap-3 p-3 ${a.acknowledged || a.dismissed ? 'opacity-60' : ''}`}>
              <AlertIcon type={a.type} size="sm" />
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-600' : a.severity === 'warning' ? 'text-yellow-700' : 'text-green-700'}`}>
                  {a.label}
                </div>
                <div className="text-[11px] text-neutral-500 truncate">
                  {a.workerId ? <Link to={`/m/emergency?worker=${a.workerId}`} className="hover:underline">{a.worker}</Link> : a.worker}
                  {' · '}{a.zone}{' · '}{a.time}
                </div>
                {!a.acknowledged && !a.dismissed && (
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => acknowledgeAlert(a.id)} className="text-[11px] bg-blue-50 text-blue-700 rounded-md px-2 py-1 font-medium flex items-center gap-1">
                      <Check size={10} /> Acknowledge
                    </button>
                    <button onClick={() => dismissAlert(a.id)} className="text-[11px] bg-neutral-100 text-neutral-600 rounded-md px-2 py-1 font-medium flex items-center gap-1">
                      <X size={10} /> Dismiss
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      </div>

      <BottomNav role="supervisor" />
    </div>
  )
}
