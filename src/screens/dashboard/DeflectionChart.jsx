import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Area, ComposedChart } from 'recharts'
import { deflectionTimeSeries, deflectionTarget } from '../../data/acmeCorp'

// Merge actual + target into single series for the chart
const chartData = []
for (let d = 0; d <= 30; d++) {
  const actual = deflectionTimeSeries.find(p => p.day === d)
  const target = deflectionTarget.find(p => p.day === d)
  // Interpolate target between known points
  let targetVal = null
  if (target) {
    targetVal = target.value
  } else {
    const before = deflectionTarget.filter(p => p.day <= d).pop()
    const after = deflectionTarget.find(p => p.day > d)
    if (before && after) {
      const ratio = (d - before.day) / (after.day - before.day)
      targetVal = Math.round(before.value + ratio * (after.value - before.value))
    }
  }
  chartData.push({
    day: d,
    label: `Day ${d}`,
    actual: actual ? actual.value : null,
    target: targetVal,
    event: actual?.event || null,
  })
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  const data = payload[0]?.payload
  return (
    <div className="bg-white border border-[#E5E5E5] rounded-xl shadow-lg px-4 py-3 text-xs">
      <div className="font-semibold text-[#0A0A0A] mb-1">{data.label}</div>
      {data.actual != null && (
        <div className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full bg-[#7C6FF7]" />
          <span className="text-[#555555]">Deflection: <span className="font-semibold text-[#0A0A0A]">{data.actual}%</span></span>
        </div>
      )}
      {data.target != null && (
        <div className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-[2px] bg-neutral-400 rounded" style={{ width: 8 }} />
          <span className="text-[#555555]">Target: <span className="font-semibold text-[#999999]">{data.target}%</span></span>
        </div>
      )}
      {data.event && <div className="text-[#7C6FF7] font-medium mt-1">{data.event}</div>}
    </div>
  )
}

const EventDot = (props) => {
  const { cx, cy, payload } = props
  if (!payload?.event) return <circle cx={cx} cy={cy} r={3} fill="#7C6FF7" stroke="white" strokeWidth={2} />
  return (
    <g>
      <circle cx={cx} cy={cy} r={5} fill="#7C6FF7" stroke="white" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={8} fill="none" stroke="#7C6FF7" strokeWidth={1} opacity={0.3} />
    </g>
  )
}

export default function DeflectionChart() {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[15px] font-semibold text-[#0A0A0A]">Deflection Rate — 7-day trend</h3>
        <div className="flex items-center gap-4 text-xs text-[#999999]">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-[2px] bg-[#7C6FF7] rounded" /> Actual
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-[2px] bg-neutral-300 rounded" style={{ borderTop: '2px dashed #D1D5DB' }} /> Target trajectory
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: '#999' }}
            tickFormatter={(d) => d % 7 === 0 || d === 30 ? `Day ${d}` : ''}
            axisLine={{ stroke: '#E5E5E5' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: '#999' }}
            tickFormatter={(v) => `${v}%`}
            axisLine={false}
            tickLine={false}
            width={45}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={80} stroke="#E5E5E5" strokeDasharray="6 4" label={{ value: 'Benchmark 80%', position: 'right', fontSize: 10, fill: '#999' }} />
          <ReferenceLine x={7} stroke="#7C6FF7" strokeDasharray="4 4" strokeOpacity={0.4} label={{ value: 'Today', position: 'top', fontSize: 10, fill: '#7C6FF7' }} />
          <Line
            type="monotone"
            dataKey="target"
            stroke="#D1D5DB"
            strokeDasharray="6 4"
            strokeWidth={2}
            dot={false}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#7C6FF7"
            strokeWidth={2.5}
            dot={<EventDot />}
            activeDot={{ r: 5, fill: '#7C6FF7', stroke: 'white', strokeWidth: 2 }}
            connectNulls
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
