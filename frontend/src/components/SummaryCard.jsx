import { FiActivity } from 'react-icons/fi'
import { formatUptime, statusColor, percentageColorClass } from '../utils/formatters'

export default function SummaryCard({
  runningContainers = 0,
  stoppedContainers = 0,
  totalVolumes = 0,
  memoryPercent = 0,
  diskPercent = 0,
  uptimeSeconds = 0,
  overallHealth = 'OFFLINE',
}) {
  const items = [
    { label: 'Running Containers', value: runningContainers, className: 'text-green-400' },
    { label: 'Stopped Containers', value: stoppedContainers, className: 'text-red-400' },
    { label: 'Total Volumes', value: totalVolumes, className: 'text-accent2' },
    { label: 'Memory Usage', value: `${Math.round(memoryPercent)}%`, className: percentageColorClass(memoryPercent) },
    { label: 'Disk Usage', value: `${Math.round(diskPercent)}%`, className: percentageColorClass(diskPercent) },
    { label: 'Server Uptime', value: formatUptime(uptimeSeconds), className: 'text-gray-200' },
  ]

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-gray-300">
          <FiActivity />
          <span className="text-sm font-medium uppercase tracking-wide">Server Summary</span>
        </div>
        <span className={`text-sm font-semibold ${statusColor(overallHealth)}`}>{overallHealth}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.label}>
            <p className="text-xs text-gray-500 uppercase">{item.label}</p>
            <p className={`text-lg font-semibold ${item.className}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
