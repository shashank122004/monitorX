import { useMemo, useState } from 'react'
import { FiChevronUp, FiChevronDown, FiDatabase } from 'react-icons/fi'

export default function VolumeTable({ volumes = [] }) {
  const [sortBy, setSortBy] = useState('name')
  const [sortDir, setSortDir] = useState('asc')

  const sorted = useMemo(() => {
    const copy = [...volumes]
    copy.sort((a, b) => {
      let av = sortBy === 'size' ? (a.size_mb ?? 0) : (a.name || '').toLowerCase()
      let bv = sortBy === 'size' ? (b.size_mb ?? 0) : (b.name || '').toLowerCase()
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return copy
  }, [volumes, sortBy, sortDir])

  function toggleSort(field) {
    if (sortBy === field) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortBy(field)
      setSortDir('asc')
    }
  }

  function SortIcon({ field }) {
    if (sortBy !== field) return null
    return sortDir === 'asc' ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />
  }

  if (!volumes || volumes.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-gray-400">
        <FiDatabase className="mx-auto mb-2" size={28} />
        No Docker volumes found.
      </div>
    )
  }

  return (
    <div className="glass rounded-2xl overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-400 border-b border-white/10">
            <th className="px-4 py-3 cursor-pointer select-none" onClick={() => toggleSort('name')}>
              <span className="inline-flex items-center gap-1">Volume Name <SortIcon field="name" /></span>
            </th>
            <th className="px-4 py-3">Mounted Path</th>
            <th className="px-4 py-3 cursor-pointer select-none" onClick={() => toggleSort('size')}>
              <span className="inline-flex items-center gap-1">Size (MB) <SortIcon field="size" /></span>
            </th>
            <th className="px-4 py-3">Used By</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((v, idx) => (
            <tr key={v.name || idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
              <td className="px-4 py-3 font-medium">{v.name || '—'}</td>
              <td className="px-4 py-3 text-gray-400 font-mono text-xs">{v.mount_path || v.mounted_path || '—'}</td>
              <td className="px-4 py-3">{v.size_mb ?? '—'}</td>
              <td className="px-4 py-3 text-gray-400">{v.used_by || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
