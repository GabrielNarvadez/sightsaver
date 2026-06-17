import { useState } from 'react'
import { Modal, Field, Input, Select } from './Modal'
import { useApp } from '../lib/AppState'

const PHOTO_DEFAULTS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=200&h=200&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1557862921-37829c790f19?w=200&h=200&fit=crop&crop=faces',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces'
]

export function WorkerForm({ open, onClose, worker }) {
  const { addWorker, updateWorker, sites } = useApp()
  const isEdit = !!worker
  const [form, setForm] = useState(() => worker || {
    name: '',
    id: '',
    phone: '',
    siteId: sites[0]?.id || 'site-1',
    zone: sites[0]?.zones?.[0] || 'Zone A',
    status: 'safe',
    photo: PHOTO_DEFAULTS[Math.floor(Math.random() * PHOTO_DEFAULTS.length)],
    sensors: { tempC: 28, humidity: 55, gasPpm: 30, batteryPct: 100, heartRate: 72 }
  })

  const site = sites.find(s => s.id === form.siteId) || sites[0]

  const update = (patch) => setForm(f => ({ ...f, ...patch }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    if (isEdit) updateWorker(worker.id, form)
    else addWorker(form)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Edit Worker' : 'Add Worker'}
      footer={
        <>
          <button type="button" onClick={onClose} className="px-3 py-2 rounded-lg text-sm bg-white/5 hover:bg-white/10">Cancel</button>
          <button type="submit" form="worker-form" className="px-3 py-2 rounded-lg text-sm font-semibold bg-helmet hover:bg-yellow-400 text-neutral-900">
            {isEdit ? 'Save changes' : 'Add worker'}
          </button>
        </>
      }
    >
      <form id="worker-form" onSubmit={submit} className="grid grid-cols-2 gap-4">
        <div className="col-span-2 flex items-center gap-3">
          <img src={form.photo} alt="" className="w-14 h-14 rounded-full object-cover bg-white/10" />
          <div className="flex-1">
            <Field label="Photo URL">
              <Input value={form.photo} onChange={e => update({ photo: e.target.value })} placeholder="https://..." />
            </Field>
          </div>
        </div>

        <Field label="Full name">
          <Input value={form.name} onChange={e => update({ name: e.target.value })} placeholder="Juan Dela Cruz" required />
        </Field>
        <Field label="Worker ID" hint={isEdit ? '' : 'Leave blank to auto-generate'}>
          <Input value={form.id} onChange={e => update({ id: e.target.value })} placeholder="WKR-2024-006" disabled={isEdit} />
        </Field>

        <Field label="Phone (for tel: link)">
          <Input value={form.phone || ''} onChange={e => update({ phone: e.target.value })} placeholder="+639170000000" />
        </Field>
        <Field label="Status">
          <Select value={form.status} onChange={e => update({ status: e.target.value })}>
            <option value="safe">Safe</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
            <option value="offline">Offline</option>
          </Select>
        </Field>

        <Field label="Site">
          <Select value={form.siteId} onChange={e => {
            const next = sites.find(s => s.id === e.target.value)
            update({ siteId: e.target.value, zone: next?.zones?.[0] || form.zone })
          }}>
            {sites.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </Select>
        </Field>
        <Field label="Zone">
          <Select value={form.zone} onChange={e => update({ zone: e.target.value })}>
            {(site?.zones || []).map(z => <option key={z} value={z}>{z}</option>)}
          </Select>
        </Field>
      </form>
    </Modal>
  )
}
