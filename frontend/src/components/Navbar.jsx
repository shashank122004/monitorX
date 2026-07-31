import { FiServer, FiClock, FiRefreshCw } from 'react-icons/fi'
import { STATUS_COLORS } from '../utils/constants'
import { formatDate } from '../utils/formatters'

export default function Navbar({ status, lastUpdated, countdown }) {
  const colors = STATUS_COLORS[status] || STATUS_COLORS.OFFLINE

  return (
    <div className="glass rounded-2xl px-4 sm:px-6 py-4 mb-6 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <FiServer className="text-accent2" size={26} />
        <span className="text-xl font-semibold tracking-wide">MonitorX</span>
      </div>

      <div className="flex flex-wrap items-center gap-6 text-sm">
        <div>
          <p className="text-gray-400 text-xs uppercase">Server Status</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`h-2.5 w-2.5 rounded-full ${colors.dot}`} />
            <span className={`font-medium ${colors.text}`}>{status}</span>
          </div>
        </div>

        <div>
          <p className="text-gray-400 text-xs uppercase flex items-center gap-1">
            <FiClock size={12} /> Last Updated
          </p>
          <p className="mt-0.5 font-mono">{lastUpdated ? formatDate(lastUpdated) : '--:--:--'}</p>
        </div>

        <div>
          <p className="text-gray-400 text-xs uppercase flex items-center gap-1">
            <FiRefreshCw size={12} /> Refreshing in
          </p>
          <p className="mt-0.5 font-mono">{countdown} sec</p>
        </div>
      </div>
    </div>
  )
}
