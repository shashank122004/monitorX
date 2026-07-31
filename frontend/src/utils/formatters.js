// Reusable formatting helpers

export function formatBytes(bytes) {
  if (bytes === null || bytes === undefined || isNaN(bytes)) return '0 B'
  if (bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(1024))
  const idx = Math.min(i, units.length - 1)
  const value = bytes / Math.pow(1024, idx)
  return `${value.toFixed(idx === 0 ? 0 : 2)} ${units[idx]}`
}

export function formatUptime(seconds) {
  if (!seconds || isNaN(seconds) || seconds < 0) return '0 minutes'
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  const parts = []
  if (days > 0) parts.push(`${days} day${days !== 1 ? 's' : ''}`)
  if (hours > 0) parts.push(`${hours} hour${hours !== 1 ? 's' : ''}`)
  if (minutes > 0 || parts.length === 0) parts.push(`${minutes} minute${minutes !== 1 ? 's' : ''}`)
  return parts.join(' ')
}

export function formatDate(date) {
  const d = date instanceof Date ? date : new Date(date)
  if (isNaN(d.getTime())) return '--:--:--'
  return d.toLocaleTimeString('en-US', { hour12: false })
}

export function statusColor(status) {
  switch (status) {
    case 'ONLINE': return 'text-green-400'
    case 'WARNING': return 'text-yellow-300'
    case 'CRITICAL': return 'text-orange-400'
    case 'OFFLINE': return 'text-red-400'
    default: return 'text-gray-400'
  }
}

export function percentageColor(pct) {
  if (pct === null || pct === undefined || isNaN(pct)) return '#6b7280'
  if (pct > 90) return '#ef4444' // red
  if (pct > 60) return '#eab308' // yellow (also covers 60-80/90 band)
  return '#22c55e' // green
}

export function percentageColorClass(pct) {
  if (pct === null || pct === undefined || isNaN(pct)) return 'text-gray-400'
  if (pct > 90) return 'text-red-400'
  if (pct > 60) return 'text-yellow-300'
  return 'text-green-400'
}
