import { useMetrics } from './hooks/useMetrics'
import Navbar from './components/Navbar'
import LoadingScreen from './components/LoadingScreen'
import { CpuCard, MemoryCard, DiskCard, NetworkCard, UptimeCard } from './components/StatusCard'
import ChartCard from './components/ChartCard'
import ContainerCard from './components/ContainerCard'
import VolumeTable from './components/VolumeTable'
import SummaryCard from './components/SummaryCard'
import { FiWifiOff, FiBox } from 'react-icons/fi'

export default function App() {
  const { metrics, history, online, loading, lastUpdated, countdown, status } = useMetrics()

  if (loading) return <LoadingScreen />

  const host = metrics?.host || {}
  const containers = metrics?.containers || []
  const volumes = metrics?.volumes || []

  const cpu = host.cpu_percent ?? host.cpu ?? 0
  const memUsed = host.memory?.used_mb ?? host.memory_used ?? 0
  const memTotal = host.memory?.total_mb ?? host.memory_total ?? 0
  const memPercent = host.memory.percent ?? host.memory?.percent ?? 0
  const diskUsed = host.disk?.used_gb ?? host.disk_used ?? 0
  const diskFree = host.disk?.free_gb ?? host.disk_free ?? 0
  const diskTotal = host.disk?.total_gb ?? host.disk_total ?? 0
  const diskPercent = host.disk_percent ?? host.disk?.percent ?? 0
  const netSent = host.network?.bytes_sent ?? 0
  const netRecv = host.network?.bytes_received ?? 0
  const uptimeSeconds = host.uptime_seconds ?? host.uptime ?? 0

  const runningContainers = containers.filter(c => (c.status || '').toLowerCase() === 'running').length
  const stoppedContainers = containers.filter(c => (c.status || '').toLowerCase() !== 'running').length

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto">
      <Navbar status={status} lastUpdated={lastUpdated} countdown={countdown} />

      {!online && (
        <div className="glass border border-red-500/30 rounded-2xl px-4 py-3 mb-6 flex items-center gap-2 text-red-300 animate-pulse">
          <FiWifiOff />
          <span>Waiting for server...</span>
        </div>
      )}

      {/* Section 1: Server Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        <CpuCard cpu={cpu} />
        <MemoryCard used={memUsed} total={memTotal} percent={memPercent} />
        <DiskCard used={diskUsed} free={diskFree} total={diskTotal} percent={diskPercent} />
        <NetworkCard sent={netSent} received={netRecv} />
        <UptimeCard seconds={uptimeSeconds} />
      </section>

      {/* Section 2: Live Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <ChartCard title="CPU History" data={history} dataKey="cpu" color="#3b82f6" unit="%" />
        <ChartCard title="Memory History" data={history} dataKey="memory" color="#22c55e" unit="%" />
        <ChartCard title="Disk History" data={history} dataKey="disk" color="#eab308" unit="%" />
        <ChartCard title="Network Traffic (Sent)" data={history} dataKey="bytesSent" color="#a855f7" isBytes />
      </section>

      {/* Section 3: Docker Containers */}
      <section className="mb-6">
        <h2 className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-gray-300 mb-3">
          <FiBox /> Docker Containers
        </h2>
        {containers.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-gray-400">No containers running.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {containers.map((c, idx) => (
              <ContainerCard key={c.name || idx} container={c} />
            ))}
          </div>
        )}
      </section>

      {/* Section 4: Docker Volumes */}
      <section className="mb-6">
        <h2 className="text-sm font-medium uppercase tracking-wide text-gray-300 mb-3">Docker Volumes</h2>
        <VolumeTable volumes={volumes} />
      </section>

      {/* Section 5: Server Summary */}
      <section className="mb-10">
        <SummaryCard
          runningContainers={runningContainers}
          stoppedContainers={stoppedContainers}
          totalVolumes={volumes.length}
          memoryPercent={memPercent}
          diskPercent={diskPercent}
          uptimeSeconds={uptimeSeconds}
          overallHealth={status}
        />
      </section>
    </div>
  )
}
