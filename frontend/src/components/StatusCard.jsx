import { FiCpu, FiHardDrive, FiWifi, FiClock } from 'react-icons/fi'
import { formatBytes, formatUptime, percentageColor, percentageColorClass } from '../utils/formatters'

function CardShell({ icon, title, children }) {
  return (
    <div className="glass rounded-2xl p-5 flex flex-col gap-3 hover:shadow-lg hover:shadow-accent/10 transition-shadow">
      <div className="flex items-center gap-2 text-gray-300">
        {icon}
        <span className="text-sm font-medium uppercase tracking-wide">{title}</span>
      </div>
      {children}
    </div>
  )
}

export function CpuCard({ cpu = 0 }) {
  const color = percentageColor(cpu)
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(cpu, 100) / 100) * circumference

  return (
    <CardShell icon={<FiCpu />} title="CPU Usage">
      <div className="flex items-center justify-center py-2">
        <svg width="110" height="110" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
          <circle
            cx="50" cy="50" r={radius} stroke={color} strokeWidth="8" fill="none"
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round" transform="rotate(-90 50 50)"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
          <text x="50" y="55" textAnchor="middle" fontSize="18" fill="#e5e9f2" fontWeight="600">
            {Math.round(cpu)}%
          </text>
        </svg>
      </div>
    </CardShell>
  )
}

export function MemoryCard({ used = 0, total = 0, percent = 0 }) {
  const colorClass = percentageColorClass(percent)
  return (
    <CardShell icon={<FiHardDrive />} title="Memory">
      <div className="flex justify-between text-sm text-gray-300">
        <span>{used} MB / {total} MB</span>
        <span className={colorClass}>{Math.round(percent)}%</span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: percentageColor(percent) }}
        />
      </div>
    </CardShell>
  )
}

export function DiskCard({ used = 0, free = 0, total = 0, percent = 0 }) {
  const colorClass = percentageColorClass(percent)
  return (
    <CardShell icon={<FiHardDrive />} title="Disk">
      <div className="text-sm text-gray-300 space-y-1">
        <div className="flex justify-between"><span>Used</span><span>{used}Gb</span></div>
        <div className="flex justify-between"><span>Free</span><span>{free}Gb</span></div>
        <div className="flex justify-between"><span>Total</span><span>{total}Gb</span></div>
      </div>
      <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: percentageColor(percent) }}
        />
      </div>
      <p className={`text-right text-sm font-medium ${colorClass}`}>{Math.round(percent)}%</p>
    </CardShell>
  )
}

export function NetworkCard({ sent = 0, received = 0 }) {
  return (
    <CardShell icon={<FiWifi />} title="Network">
      <div className="text-sm text-gray-300 space-y-2">
        <div className="flex justify-between">
          <span>Bytes Sent</span>
          <span className="font-mono text-accent2">{formatBytes(sent)}</span>
        </div>
        <div className="flex justify-between">
          <span>Bytes Received</span>
          <span className="font-mono text-accent2">{formatBytes(received)}</span>
        </div>
      </div>
    </CardShell>
  )
}

export function UptimeCard({ seconds = 0 }) {
  return (
    <CardShell icon={<FiClock />} title="Uptime">
      <p className="text-lg font-semibold text-gray-100">{formatUptime(seconds)}</p>
    </CardShell>
  )
}
