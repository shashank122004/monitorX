import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { formatBytes } from '../utils/formatters'

export default function ChartCard({ title, data, dataKey, color = '#3b82f6', unit = '%', isBytes = false }) {
  return (
    <div className="glass rounded-2xl p-4 sm:p-5">
      <p className="text-sm font-medium uppercase tracking-wide text-gray-300 mb-2">{title}</p>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.5} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="time" tick={{ fill: '#8b93a7', fontSize: 10 }} interval="preserveStartEnd" />
            <YAxis tick={{ fill: '#8b93a7', fontSize: 10 }} width={45}
              tickFormatter={(v) => isBytes ? formatBytes(v) : `${v}${unit}`} />
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              labelStyle={{ color: '#8b93a7' }}
              formatter={(v) => isBytes ? formatBytes(v) : `${v}${unit}`}
            />
            <Area type="monotone" dataKey={dataKey} stroke={color} fill={`url(#grad-${dataKey})`} strokeWidth={2}
              isAnimationActive animationDuration={500} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
