import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Check, X, Plus } from 'lucide-react'
import { DashboardLayout, SearchBar } from '../../components/DashboardLayout'
import { AlertIcon } from '../../components/AlertIcon'
import { useApp } from '../../lib/AppState'

export default function AlertsPage() {
  const [params, setParams] = useSearchParams()
  const severity = params.get('severity') || 'all'
  const status = params.get('status') || 'open' // open | acknowledged | dismissed | all
  const { alerts, workers, acknowledgeAlert, dismissAlert, addAlert } = useApp()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return alerts.filter(a => {
      if (severity !== 'all' && a.severity !== severity) return false
      if (status === 'open' && (a.acknowledged || a.dismissed)) return false
      if (status === 'acknowledged' && !a.acknowledged) return false
      if (status === 'dismissed' && !a.dismissed) return false
      if (query && !a.label.toLowerCase().includes(query.toLowerCase()) && !a.worker.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
  }, [alerts, severity, status, query])

  const setSeverity = (v) => { params.set('severity', v); setParams(params, { replace: true }) }
  const setStatus = (v) => { params.set('status', v); setParams(params, { replace: true }) }

  const triggerImpactAlert = () => {
    const w = workers[Math.floor(Math.random() * workers.length)]
    if (!w) return
    addAlert({
      type: 'impact',
      severity: 'critical',
      label: 'Impact Detected',
      worker: w.name,
      workerId: w.id,
      zone: w.zone,
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    })
  }

  return (
    <DashboardLayout
      title="Alerts"
      subtitle={`${filtered.length} ${status === 'all' ? 'total' : status} alert${filtered.length === 1 ? '' : 's'}`}
    >
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <SearchBar value={query} onChange={setQuery} placeholder="Search alerts…" />
          <Group label="Status">
            <Chip active={status === 'open'} onClick={() => setStatus('open')}>Open</Chip>
            <Chip active={status === 'acknowledged'} onClick={() => setStatus('acknowledged')}>Acknowledged</Chip>
            <Chip active={status === 'dismissed'} onClick={() => setStatus('dismissed')}>Dismissed</Chip>
            <Chip active={status === 'all'} onClick={() => setStatus('all')}>All</Chip>
          </Group>
          <Group label="Severity">
            <Chip active={severity === 'all'} onClick={() => setSeverity('all')}>All</Chip>
            <Chip active={severity === 'critical'} onClick={() => setSeverity('critical')} tone="red">Critical</Chip>
            <Chip active={severity === 'warning'} onClick={() => setSeverity('warning')} tone="yellow">Warning</Chip>
            <Chip active={severity === 'ok'} onClick={() => setSeverity('ok')} tone="green">OK</Chip>
          </Group>
        </div>
        <button
          onClick={triggerImpactAlert}
          className="bg-helmet hover:bg-yellow-400 text-neutral-900 font-semibold rounded-lg px-4 py-2 text-sm flex items-center gap-2"
          title="Simulate a new impact alert for a random worker"
        >
          <Plus size={16} /> Trigger Demo Alert
        </button>
      </div>

      <div className="bg-neutral-800/60 border border-white/5 rounded-xl divide-y divide-white/5">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-white/50">No alerts match these filters.</div>
        ) : filtered.map(a => (
          <div key={a.id} className={`flex items-center gap-4 p-4 ${a.acknowledged || a.dismissed ? 'opacity-60' : ''}`}>
            <AlertIcon type={a.type} />
            <div className="flex-1 min-w-0">
              <div className={`text-sm font-semibold ${a.severity === 'critical' ? 'text-red-400' : a.severity === 'warning' ? 'text-yellow-400' : 'text-green-400'}`}>
                {a.label}
                {a.acknowledged && <span className="ml-2 text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">ACK</span>}
                {a.dismissed && <span className="ml-2 text-[10px] bg-white/10 text-white/60 px-1.5 py-0.5 rounded">DISMISSED</span>}
              </div>
              <div className="text-xs text-white/60">
                {a.workerId ? <Link to={`/workers/${a.workerId}`} className="hover:text-helmet">{a.worker}</Link> : a.worker}
                {' · '}{a.zone}{' · '}{a.time}
              </div>
            </div>
            {!a.acknowledged && !a.dismissed && (
              <div className="flex items-center gap-1">
                <button onClick={() => acknowledgeAlert(a.id)} className="bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 rounded-md px-3 py-1.5 text-xs font-medium flex items-center gap-1.5">
                  <Check size={12} /> Acknowledge
                </button>
                <button onClick={() => dismissAlert(a.id)} className="bg-white/5 hover:bg-white/10 text-white/70 rounded-md px-3 py-1.5 text-xs font-medium flex items-center gap-1.5">
                  <X size={12} /> Dismiss
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}

function Group({ label, children }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-[10px] uppercase tracking-wide text-white/40 mr-1">{label}</span>
      {children}
    </div>
  )
}

function Chip({ active, onClick, tone, children }) {
  const cls = active
    ? (tone === 'red' ? 'bg-red-500/20 text-red-300 border-red-500/40'
      : tone === 'yellow' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40'
      : tone === 'green' ? 'bg-green-500/20 text-green-300 border-green-500/40'
      : 'bg-helmet text-neutral-900 border-helmet')
    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
  return <button onClick={onClick} className={`text-xs font-medium rounded-md px-2.5 py-1.5 border ${cls}`}>{children}</button>
}
