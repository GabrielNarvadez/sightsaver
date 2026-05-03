import { useEffect, useState } from 'react'
import { initialWorkers } from './demoData'

const jitter = (v, range, min, max) => {
  const next = v + (Math.random() - 0.5) * range
  return Math.min(max, Math.max(min, +next.toFixed(1)))
}

export function useLiveSensors(intervalMs = 3000) {
  const [workers, setWorkers] = useState(initialWorkers)

  useEffect(() => {
    const id = setInterval(() => {
      setWorkers((prev) => prev.map((w) => ({
        ...w,
        sensors: {
          tempC: jitter(w.sensors.tempC, 0.4, 26, 38),
          humidity: Math.round(jitter(w.sensors.humidity, 1.5, 50, 75)),
          gasPpm: Math.round(jitter(w.sensors.gasPpm, 2, 25, 60)),
          batteryPct: w.sensors.batteryPct,
          heartRate: Math.round(jitter(w.sensors.heartRate, 1.5, 60, 95))
        }
      })))
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return workers
}
