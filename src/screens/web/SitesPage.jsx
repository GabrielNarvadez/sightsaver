import { useState } from 'react'
import { Plus, Pencil, Trash2, MapPin, X } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Modal, ConfirmDialog, Field, Input } from '../../components/Modal'
import { useApp } from '../../lib/AppState'

export default function SitesPage() {
  const { sites, workers, addSite, updateSite, removeSite } = useApp()
  const [editing, setEditing] = useState(null)
  const [adding, setAdding] = useState(false)
  const [deleting, setDeleting] = useState(null)

  return (
    <DashboardLayout title="Sites" subtitle={`${sites.length} site${sites.length === 1 ? '' : 's'}`}>
      <div className="flex justify-end">
        <button
          onClick={() => setAdding(true)}
          className="bg-helmet hover:bg-yellow-400 text-neutral-900 font-semibold rounded-lg px-4 py-2 text-sm flex items-center gap-2"
        >
          <Plus size={16} /> Add Site
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {sites.map(site => {
          const count = workers.filter(w => w.siteId === site.id).length
          return (
            <div key={site.id} className="bg-neutral-800/60 border border-white/5 rounded-xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="bg-helmet/15 text-helmet rounded-lg w-10 h-10 flex items-center justify-center"><MapPin size={18} /></div>
                  <div>
                    <div className="font-semibold">{site.name}</div>
                    <div className="text-xs text-white/60">{site.address || 'No address'}</div>
                    <div className="text-xs text-white/50 mt-1">{count} worker{count === 1 ? '' : 's'} · {site.zones.length} zones</div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setEditing(site)} className="bg-white/5 hover:bg-white/10 rounded-md p-1.5"><Pencil size={14} /></button>
                  <button onClick={() => setDeleting(site)} className="bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-md p-1.5"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {site.zones.map(z => (
                  <span key={z} className="bg-white/5 text-xs rounded-md px-2 py-1">{z}</span>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {adding && <SiteForm open onClose={() => setAdding(false)} onSave={addSite} />}
      {editing && <SiteForm open onClose={() => setEditing(null)} site={editing} onSave={(patch) => updateSite(editing.id, patch)} />}
      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => removeSite(deleting.id)}
        title="Delete site?"
        message={`Workers assigned to "${deleting?.name}" will keep their zone label but lose their site link.`}
        confirmLabel="Delete site"
      />
    </DashboardLayout>
  )
}

function SiteForm({ open, onClose, site, onSave }) {
  const [form, setForm] = useState(() => site || { name: '', address: '', zones: [] })
  const [zoneDraft, setZoneDraft] = useState('')
  const update = (patch) => setForm(f => ({ ...f, ...patch }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    onSave(form)
    onClose()
  }

  const addZone = () => {
    const z = zoneDraft.trim()
    if (!z || form.zones.includes(z)) return
    update({ zones: [...form.zones, z] })
    setZoneDraft('')
  }

  const removeZone = (z) => update({ zones: form.zones.filter(x => x !== z) })

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={site ? 'Edit Site' : 'Add Site'}
      footer={
        <>
          <button type="button" onClick={onClose} className="px-3 py-2 rounded-lg text-sm bg-white/5 hover:bg-white/10">Cancel</button>
          <button type="submit" form="site-form" className="px-3 py-2 rounded-lg text-sm font-semibold bg-helmet hover:bg-yellow-400 text-neutral-900">
            {site ? 'Save changes' : 'Add site'}
          </button>
        </>
      }
    >
      <form id="site-form" onSubmit={submit} className="space-y-4">
        <Field label="Site name">
          <Input value={form.name} onChange={e => update({ name: e.target.value })} placeholder="Building Site 1 — Main Area" required />
        </Field>
        <Field label="Address">
          <Input value={form.address || ''} onChange={e => update({ address: e.target.value })} placeholder="123 Construction Ave" />
        </Field>
        <Field label="Zones">
          <div className="flex gap-2">
            <Input value={zoneDraft} onChange={e => setZoneDraft(e.target.value)} placeholder="Zone A" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addZone() } }} />
            <button type="button" onClick={addZone} className="bg-white/10 hover:bg-white/15 rounded-lg px-3 text-sm">Add</button>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {form.zones.map(z => (
              <span key={z} className="bg-white/5 text-xs rounded-md px-2 py-1 flex items-center gap-1">
                {z}
                <button type="button" onClick={() => removeZone(z)} className="text-white/40 hover:text-red-400"><X size={12} /></button>
              </span>
            ))}
          </div>
        </Field>
      </form>
    </Modal>
  )
}
