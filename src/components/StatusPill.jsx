const map = {
  safe: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-800',
  critical: 'bg-red-100 text-red-700',
  offline: 'bg-neutral-100 text-neutral-500',
  online: 'bg-green-100 text-green-700'
}
const label = {
  safe: 'SAFE', warning: 'WARNING', critical: 'CRITICAL', offline: 'OFFLINE', online: 'ONLINE'
}

export function StatusPill({ status, size = 'sm' }) {
  const cls = map[status] || map.offline
  const sz = size === 'sm' ? 'text-[10px] px-2 py-1' : 'text-xs px-2.5 py-1'
  return <span className={`rounded-md font-semibold tracking-wide ${cls} ${sz}`}>{label[status] || status.toUpperCase()}</span>
}

export function StatusDot({ status }) {
  const c = {
    safe: 'bg-green-500', warning: 'bg-yellow-500', critical: 'bg-red-500', offline: 'bg-neutral-400', ok: 'bg-green-500'
  }[status] || 'bg-neutral-400'
  return <span className={`inline-block w-2 h-2 rounded-full ${c}`} />
}
