import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { initialWorkers, initialAlerts, initialSites, initialSettings, SUPERVISOR, EMERGENCY_CONTACT } from './demoData'

const STORAGE_KEY = 'sightsaver:v1'

const defaultState = () => ({
  workers: initialWorkers,
  alerts: initialAlerts.map(a => ({ ...a, acknowledged: false, dismissed: false })),
  sites: initialSites,
  settings: initialSettings,
  session: { role: null, name: null }
})

const load = () => {
  if (typeof window === 'undefined') return defaultState()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    const parsed = JSON.parse(raw)
    return { ...defaultState(), ...parsed }
  } catch {
    return defaultState()
  }
}

const save = (state) => {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch {}
}

const Ctx = createContext(null)

export function AppStateProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => { save(state) }, [state])

  const addWorker = useCallback((w) => setState(s => ({
    ...s,
    workers: [...s.workers, { ...w, id: w.id || `WKR-${Date.now()}`, online: true }]
  })), [])

  const updateWorker = useCallback((id, patch) => setState(s => ({
    ...s,
    workers: s.workers.map(w => w.id === id ? { ...w, ...patch, sensors: { ...w.sensors, ...(patch.sensors || {}) } } : w)
  })), [])

  const removeWorker = useCallback((id) => setState(s => ({
    ...s,
    workers: s.workers.filter(w => w.id !== id),
    alerts: s.alerts.filter(a => a.workerId !== id)
  })), [])

  const addAlert = useCallback((a) => setState(s => ({
    ...s,
    alerts: [{ id: `a-${Date.now()}`, acknowledged: false, dismissed: false, ...a }, ...s.alerts]
  })), [])

  const acknowledgeAlert = useCallback((id) => setState(s => ({
    ...s,
    alerts: s.alerts.map(a => a.id === id ? { ...a, acknowledged: true } : a)
  })), [])

  const dismissAlert = useCallback((id) => setState(s => ({
    ...s,
    alerts: s.alerts.map(a => a.id === id ? { ...a, dismissed: true } : a)
  })), [])

  const acknowledgeAll = useCallback(() => setState(s => ({
    ...s,
    alerts: s.alerts.map(a => ({ ...a, acknowledged: true }))
  })), [])

  const addSite = useCallback((site) => setState(s => ({
    ...s,
    sites: [...s.sites, { ...site, id: site.id || `site-${Date.now()}`, zones: site.zones || [] }]
  })), [])

  const updateSite = useCallback((id, patch) => setState(s => ({
    ...s,
    sites: s.sites.map(site => site.id === id ? { ...site, ...patch } : site)
  })), [])

  const removeSite = useCallback((id) => setState(s => ({
    ...s,
    sites: s.sites.filter(site => site.id !== id)
  })), [])

  const updateSettings = useCallback((patch) => setState(s => ({
    ...s,
    settings: { ...s.settings, ...patch }
  })), [])

  const signIn = useCallback((role) => setState(s => ({
    ...s,
    session: {
      role,
      name: role === 'supervisor' ? SUPERVISOR.name : role === 'emergency' ? EMERGENCY_CONTACT.name : 'Worker'
    }
  })), [])

  const signOut = useCallback(() => setState(s => ({ ...s, session: { role: null, name: null } })), [])

  const resetDemo = useCallback(() => {
    const fresh = defaultState()
    setState(fresh)
  }, [])

  const value = useMemo(() => ({
    ...state,
    addWorker, updateWorker, removeWorker,
    addAlert, acknowledgeAlert, dismissAlert, acknowledgeAll,
    addSite, updateSite, removeSite,
    updateSettings,
    signIn, signOut,
    resetDemo
  }), [state, addWorker, updateWorker, removeWorker, addAlert, acknowledgeAlert, dismissAlert, acknowledgeAll, addSite, updateSite, removeSite, updateSettings, signIn, signOut, resetDemo])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp must be used inside <AppStateProvider>')
  return v
}
