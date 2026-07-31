export const API_BASE_URL = 'http://10.126.208.232:3001' || 'http://192.168.1.3:3001'
export const REFRESH_INTERVAL_MS = 10000
export const MAX_SAMPLES = 60

export const STATUS = {
  ONLINE: 'ONLINE',
  OFFLINE: 'OFFLINE',
  WARNING: 'WARNING',
  CRITICAL: 'CRITICAL',
}

export const STATUS_COLORS = {
  ONLINE: { dot: 'bg-green-500', text: 'text-green-400', ring: 'ring-green-500/40' },
  OFFLINE: { dot: 'bg-red-500', text: 'text-red-400', ring: 'ring-red-500/40' },
  WARNING: { dot: 'bg-yellow-400', text: 'text-yellow-300', ring: 'ring-yellow-400/40' },
  CRITICAL: { dot: 'bg-orange-500', text: 'text-orange-400', ring: 'ring-orange-500/40' },
}
