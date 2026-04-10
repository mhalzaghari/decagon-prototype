import { useNavigate } from 'react-router-dom'
import { categoryPerformance } from '../../data/acmeCorp'

const statusConfig = {
  green: { color: '#16A34A', label: 'Good' },
  amber: { color: '#D97706', label: 'Improving' },
  red:   { color: '#DC2626', label: 'At Risk' },
}
const getStatusLabel = (cat) => {
  if (cat.statusLabel) return cat.statusLabel
  if (cat.trend === 'down' && cat.status === 'red') return 'Needs attention'
  return statusConfig[cat.status].label
}
const channelIcon = { Chat: '💬', Email: '✉', Phone: '☎' }  // will use text instead

const trendIcon = {
  up:   { symbol: '↑', color: '#16A34A' },
  down: { symbol: '↓', color: '#DC2626' },
  flat: { symbol: '→', color: '#999999' },
}

export default function CategoryTable({ selectedCategory, onSelectCategory }) {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-[#F7F7F7] text-[10px] font-medium text-[#999999] uppercase tracking-wider">
            <th className="text-left px-6 py-3">Category</th>
            <th className="text-left px-4 py-3">Channel</th>
            <th className="text-right px-4 py-3">Deflection</th>
            <th className="text-right px-4 py-3">CSAT</th>
            <th className="text-right px-4 py-3">Volume</th>
            <th className="text-center px-4 py-3">Trend</th>
            <th className="text-left px-4 py-3">Status</th>
            <th className="text-right px-6 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {categoryPerformance.map((cat) => {
            const st = statusConfig[cat.status]
            const tr = trendIcon[cat.trend]
            const isSelected = selectedCategory === cat.name
            const hasAction = cat.status === 'red'
            const isNeedsAttention = cat.statusLabel === 'Needs attention' || (cat.trend === 'down' && cat.status === 'red')
            const isTopPriority = cat.status === 'red' && cat.trend !== 'up'

            return (
              <tr
                key={cat.name}
                className={`border-t cursor-pointer transition-colors text-sm
                  ${isSelected ? 'bg-[#F0EFFE]/50' : 'hover:bg-[#FAFAFA]'}
                  ${isNeedsAttention ? 'bg-[#FEF2F2]/30 border-neutral-100' : 'border-neutral-100'}
                `}
                style={isTopPriority ? { borderLeft: '3px solid #DC2626' } : {}}
                onClick={() => onSelectCategory(cat.name === selectedCategory ? null : cat.name)}
              >
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: st.color }} />
                    <span className={`text-[#0A0A0A] ${isTopPriority ? 'font-bold' : 'font-medium'}`}>{cat.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-xs text-[#555]">{cat.channel}</td>
                <td className="text-right px-4 py-3.5 font-semibold text-[#0A0A0A]">{cat.deflection}%</td>
                <td className="text-right px-4 py-3.5 text-[#555555]">{cat.csat}</td>
                <td className="text-right px-4 py-3.5 text-[#555555]">{cat.volume}</td>
                <td className="text-center px-4 py-3.5">
                  <span style={{ color: tr.color }} className="font-semibold">{tr.symbol}</span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.color }} />
                    <span className={`text-xs ${isNeedsAttention ? 'font-bold' : 'font-medium'}`} style={{ color: st.color }}>{getStatusLabel(cat)}</span>
                    {isNeedsAttention && (
                      <span className="text-[9px] font-semibold text-[#DC2626] bg-[#FEF2F2] rounded-full px-2 py-0.5 ml-1">
                        Declining — item in queue
                      </span>
                    )}
                  </div>
                </td>
                <td className="text-right px-6 py-3.5">
                  {hasAction ? (
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/actions') }}
                      className="text-xs font-semibold text-[#7C6FF7] hover:text-[#6B5DE6] transition-colors cursor-pointer"
                    >
                      Item ready →
                    </button>
                  ) : (
                    <span className="text-xs text-[#999999]">—</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
