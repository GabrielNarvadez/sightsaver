// Demo workers — exact roster shown in the mockups.
// Photos pulled from Unsplash construction-helmet portraits (free to use).

export const SITE_NAME = 'Building Site 1 — Main Area'

export const initialWorkers = [
  {
    id: 'WKR-2024-001',
    name: 'Juan Dela Cruz',
    zone: 'Zone A',
    status: 'critical',
    online: true,
    photo: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=200&h=200&fit=crop&crop=faces',
    sensors: { tempC: 36.8, humidity: 68, gasPpm: 52, batteryPct: 85, heartRate: 72 }
  },
  {
    id: 'WKR-2024-002',
    name: 'Mark Reyes',
    zone: 'Zone B',
    status: 'warning',
    online: true,
    photo: 'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=200&h=200&fit=crop&crop=faces',
    sensors: { tempC: 33.2, humidity: 60, gasPpm: 48, batteryPct: 78, heartRate: 80 }
  },
  {
    id: 'WKR-2024-003',
    name: 'Pedro Santos',
    zone: 'Zone C',
    status: 'warning',
    online: true,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces',
    sensors: { tempC: 31.5, humidity: 65, gasPpm: 45, batteryPct: 92, heartRate: 76 }
  },
  {
    id: 'WKR-2024-004',
    name: 'Eric Mendoza',
    zone: 'Zone D',
    status: 'safe',
    online: true,
    photo: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=200&h=200&fit=crop&crop=faces',
    sensors: { tempC: 28.6, humidity: 55, gasPpm: 30, batteryPct: 88, heartRate: 70 }
  },
  {
    id: 'WKR-2024-005',
    name: 'James Wilson',
    zone: 'Zone E',
    status: 'safe',
    online: true,
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces',
    sensors: { tempC: 27.9, humidity: 58, gasPpm: 28, batteryPct: 91, heartRate: 68 }
  }
]

export const initialAlerts = [
  { id: 'a1', type: 'impact', label: 'Impact Detected', worker: 'Juan Dela Cruz', zone: 'Zone A', time: '10:32 AM', severity: 'critical' },
  { id: 'a2', type: 'temperature', label: 'High Temperature', worker: 'Mark Reyes', zone: 'Zone B', time: '10:15 AM', severity: 'warning' },
  { id: 'a3', type: 'gas', label: 'Gas Level Elevated', worker: 'Pedro Santos', zone: 'Zone C', time: '09:58 AM', severity: 'warning' },
  { id: 'a4', type: 'ok', label: 'All Systems Normal', worker: 'Eric Mendoza', zone: 'Zone D', time: '09:45 AM', severity: 'ok' }
]

export const tempTrend = [
  { t: '00:00', v: 26 }, { t: '04:00', v: 27 }, { t: '08:00', v: 30 },
  { t: '10:00', v: 32.4 }, { t: '12:00', v: 34 }, { t: '16:00', v: 33 },
  { t: '20:00', v: 29 }
]

export const alertsByType = [
  { label: 'Impact', value: 35, color: '#ef4444' },
  { label: 'Temperature', value: 30, color: '#eab308' },
  { label: 'Gas', value: 20, color: '#fb923c' },
  { label: 'Others', value: 15, color: '#9ca3af' }
]

export const SUPERVISOR = { name: 'John Smith', role: 'Supervisor' }
export const EMERGENCY_CONTACT = {
  name: 'Maria Dela Cruz',
  worker: 'Juan Dela Cruz (Worker)',
  relation: 'Wife'
}
