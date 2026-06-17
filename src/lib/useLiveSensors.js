import { useEffect, useRef } from 'react'
import { useApp } from './AppState'

const jitter = (v, range, min, max) => {
  const next = v + (Math.random() - 0.5) * range
  return Math.min(max, Math.max(min, +next.toFixed(1)))
}

// Reads workers from AppState and jitters their sensors in-place every `intervalMs`.
// Uses a ref so the interval stays mounted across worker-list changes.
export function useLiveSensors(intervalMs = 3000) {
  const { workers, updateWorker } = useApp()
  const workersRef = useRef(workers)
  workersRef.current = workers

  useEffect(() => {
    const id = setInterval(() => {
      workersRef.current.forEach(w => {
        if (!w.online) return
        updateWorker(w.id, {
          sensors: {
            tempC: jitter(w.sensors.tempC, 0.4, 26, 38),
            humidity: Math.round(jitter(w.sensors.humidity, 1.5, 50, 75)),
            gasPpm: Math.round(jitter(w.sensors.gasPpm, 2, 25, 60)),
            batteryPct: w.sensors.batteryPct,
            heartRate: Math.round(jitter(w.sensors.heartRate, 1.5, 60, 95))
          }
        })
      })
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, updateWorker])

  return workers
}
