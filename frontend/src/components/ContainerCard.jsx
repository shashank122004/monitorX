import { FiBox } from 'react-icons/fi'
import { formatDate } from '../utils/formatters'

const HEALTH_COLORS = {
  healthy: { dot: 'bg-green-500', ring: 'ring-green-500/30', text: 'text-green-400' },
  starting: { dot: 'bg-yellow-400', ring: 'ring-yellow-400/30', text: 'text-yellow-300' },
  exited: { dot: 'bg-red-500', ring: 'ring-red-500/30', text: 'text-red-400' },
  unhealthy: { dot: 'bg-red-500', ring: 'ring-red-500/30', text: 'text-red-400' },
}

function getColors(container) {
  const status = (container.status || '').toLowerCase()
  const health = (container.health || '').toLowerCase()
  if (status === 'exited') return HEALTH_COLORS.exited
  if (health === 'unhealthy') return HEALTH_COLORS.unhealthy
  if (health === 'starting') return HEALTH_COLORS.starting
  return HEALTH_COLORS.healthy
}

export default function ContainerCard({ container }) {
  const colors = getColors(container)

  return (
    <div className={`glass rounded-2xl p-4 flex flex-col gap-2 ring-1 ${colors.ring} transition-all`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <FiBox className="text-accent2 shrink-0" />
          <span className="font-medium truncate">{container.name || 'unnamed'}</span>
        </div>
        <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${colors.dot}`} />
      </div>

      <p className="text-xs text-gray-400 truncate">{container.image || 'unknown image'}</p>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-gray-300 mt-1">
        <div className="flex justify-between"><span className="text-gray-500">Status</span><span>{container.status || '—'}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Health</span><span className={colors.text}>{container.health || '—'}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">CPU</span><span>{container.cpu_percent ?? container.cpu ?? 0}%</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Memory</span><span>{container.memory_mb ?? container.memory ?? 0} MB</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Restarts</span><span>{container.restart_count ?? 0}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Started</span><span>{container.started_at ? formatDate(container.started_at) : '—'}</span></div>
      </div>
    </div>
  )
}
