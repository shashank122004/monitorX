import { FiActivity } from 'react-icons/fi'

export default function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-bg">
      <FiActivity className="text-accent animate-pulse" size={48} />
      <p className="text-gray-300 text-lg">Connecting to MonitorX...</p>
    </div>
  )
}
