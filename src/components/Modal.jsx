import { useEffect } from 'react'
import { X } from 'lucide-react'

export function Modal({ open, onClose, title, children, footer, maxWidth = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full ${maxWidth} bg-neutral-900 border border-white/10 rounded-2xl shadow-2xl text-white max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 sticky top-0 bg-neutral-900">
          <h2 className="font-semibold">{title}</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white"><X size={18} /></button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer && <div className="px-5 py-4 border-t border-white/10 flex items-center justify-end gap-2 sticky bottom-0 bg-neutral-900">{footer}</div>}
      </div>
    </div>
  )
}

export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Delete', tone = 'danger' }) {
  const btn = tone === 'danger'
    ? 'bg-red-500 hover:bg-red-600 text-white'
    : 'bg-helmet hover:bg-yellow-400 text-neutral-900'
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      maxWidth="max-w-sm"
      footer={
        <>
          <button onClick={onClose} className="px-3 py-2 rounded-lg text-sm bg-white/5 hover:bg-white/10">Cancel</button>
          <button onClick={() => { onConfirm(); onClose() }} className={`px-3 py-2 rounded-lg text-sm font-semibold ${btn}`}>{confirmLabel}</button>
        </>
      }
    >
      <p className="text-sm text-white/80">{message}</p>
    </Modal>
  )
}

export function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-white/70 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-white/50 mt-1">{hint}</span>}
    </label>
  )
}

export function Input(props) {
  return <input {...props} className={`w-full bg-white/5 border border-white/10 focus:border-helmet/60 outline-none rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/40 ${props.className || ''}`} />
}

export function Select({ children, ...props }) {
  return (
    <select {...props} className={`w-full bg-white/5 border border-white/10 focus:border-helmet/60 outline-none rounded-lg px-3 py-2 text-sm text-white ${props.className || ''}`}>
      {children}
    </select>
  )
}
