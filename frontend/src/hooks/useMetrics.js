import { useEffect, useRef, useState, useCallback } from 'react'
import { fetchMetrics } from '../services/api'
import { REFRESH_INTERVAL_MS, MAX_SAMPLES, STATUS } from '../utils/constants'

// Derives overall server status from metrics + connectivity
function deriveStatus(online, metrics) {
  if (!online) return STATUS.OFFLINE
  if (!metrics) return STATUS.OFFLINE

  const cpu = metrics?.host?.cpu_percent ?? metrics?.host?.cpu ?? 0
  const mem = metrics?.host?.memory_percent ?? metrics?.host?.memory?.percent ?? 0
  const disk = metrics?.host?.disk_percent ?? metrics?.host?.disk?.percent ?? 0
  const containers = metrics?.containers ?? []

  const anyExited = containers.some(c => (c.status || '').toLowerCase() === 'exited')
  const anyUnhealthy = containers.some(c => (c.health || '').toLowerCase() === 'unhealthy')

  if (cpu > 90 || mem > 95 || disk > 90 || anyExited) return STATUS.CRITICAL
  if (anyUnhealthy) return STATUS.WARNING
  return STATUS.ONLINE
}

export function useMetrics() {
  const [metrics, setMetrics] = useState(null)
  const [history, setHistory] = useState([])
  const [online, setOnline] = useState(true)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL_MS / 1000)

  const timerRef = useRef(null)
  const countdownRef = useRef(null)
  const mountedRef = useRef(true)

  const load = useCallback(async () => {
    try {
      const data = await fetchMetrics()
      if (!mountedRef.current) return
      setMetrics(data)
      setOnline(true)
      setLastUpdated(new Date())
      setHistory(prev => {
        const sample = {
          time: new Date().toLocaleTimeString('en-US', { hour12: false }),
          cpu: data?.host?.cpu_percent ?? data?.host?.cpu ?? 0,
          memory: data?.host?.memory_percent ?? data?.host?.memory?.percent ?? 0,
          disk: data?.host?.disk_percent ?? data?.host?.disk?.percent ?? 0,
          bytesSent: data?.host?.network?.bytes_sent ?? 0,
          bytesRecv: data?.host?.network?.bytes_recv ?? 0,
        }
        const next = [...prev, sample]
        return next.slice(-MAX_SAMPLES)
      })
    } catch (err) {
      if (!mountedRef.current) return
      setOnline(false)
      // keep last successfully received metrics visible
    } finally {
      if (mountedRef.current) setLoading(false)
      setCountdown(REFRESH_INTERVAL_MS / 1000)
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    load()
    timerRef.current = setInterval(load, REFRESH_INTERVAL_MS)
    countdownRef.current = setInterval(() => {
      setCountdown(c => (c > 0 ? c - 1 : 0))
    }, 1000)

    return () => {
      mountedRef.current = false
      clearInterval(timerRef.current)
      clearInterval(countdownRef.current)
    }
  }, [load])

  const status = deriveStatus(online, metrics)

  return { metrics, history, online, loading, lastUpdated, countdown, status }
}
