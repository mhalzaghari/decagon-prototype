import { useNavigate } from 'react-router-dom'
import { deflectionTimeSeries, csatTimeSeries, baseline } from '../../data/acmeCorp'

export default function KPIRow({ pendingCount, totalTicketsAffected }) {
  const navigate = useNavigate()
  const currentDeflection = deflectionTimeSeries[deflectionTimeSeries.length - 1].value
  const baselineDeflection = deflectionTimeSeries[0].value
  const deflectionChange = currentDeflection - baselineDeflection
  const currentCSAT = csatTimeSeries[csatTimeSeries.length - 1].value
  const csatChange = (currentCSAT - baseline.csat).toFixed(1)
  const targetDeflection = 80
  const pctOfTarget = Math.round((currentDeflection / targetDeflection) * 100)

  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Deflection Rate */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow">
        <div className="text-xs font-medium text-[#999999] uppercase tracking-wider mb-3">Deflection Rate</div>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-4xl font-[800] text-[#0A0A0A] tracking-tight">{currentDeflection}%</span>
          <span className="text-sm font-semibold text-[#16A34A] flex items-center gap-0.5">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 8V2M2 4l3-3 3 3" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            +{deflectionChange}pts
          </span>
        </div>
        <div className="text-xs text-[#999999] mb-4">since baseline</div>
        {/* Mini sparkline */}
        <div className="flex items-end gap-[3px] h-8 mb-3">
          {deflectionTimeSeries.map((d, i) => (
            <div
              key={i}
              className="flex-1 bg-[#7C6FF7] rounded-t-sm transition-all"
              style={{ height: `${((d.value - 25) / 25) * 100}%`, opacity: 0.4 + (i / deflectionTimeSeries.length) * 0.6 }}
            />
          ))}
        </div>
        <div className="relative h-1.5 bg-neutral-100 rounded-full mb-1.5 overflow-hidden">
          <div className="absolute h-full bg-[#7C6FF7] rounded-full transition-all" style={{ width: `${(currentDeflection / targetDeflection) * 100}%` }} />
        </div>
        <div className="flex justify-between text-[10px] mb-2">
          <span className="text-[#555555]">{pctOfTarget}% of target</span>
          <span className="text-[#7C6FF7] font-medium">Target: {targetDeflection}%</span>
        </div>
        <div className="text-[11px] text-[#555] leading-snug">At current pace, projected to hit target by <span className="font-semibold text-[#0A0A0A]">Day 24</span>.</div>
      </div>

      {/* CSAT */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow">
        <div className="text-xs font-medium text-[#999999] uppercase tracking-wider mb-3">Customer Satisfaction</div>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-2xl font-[800] text-[#0A0A0A] tracking-tight">{currentCSAT}</span>
          <span className="text-sm font-normal text-[#999999]">/ 5</span>
          <span className="text-xs font-semibold text-[#16A34A] flex items-center gap-0.5">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 8V2M2 4l3-3 3 3" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            +{csatChange}
          </span>
        </div>
        {/* Hero: AI vs Human split */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-[#F0FDF4] rounded-xl p-4 text-center">
            <div className="text-3xl font-[800] text-[#16A34A] tracking-tight">4.5</div>
            <div className="text-xs font-semibold text-[#16A34A] mt-1">AI-resolved</div>
          </div>
          <div className="bg-[#FFFBEB] rounded-xl p-4 text-center">
            <div className="text-3xl font-[800] text-[#D97706] tracking-tight">3.8</div>
            <div className="text-xs font-semibold text-[#D97706] mt-1">Human-handled</div>
          </div>
        </div>
        <div className="text-[11px] text-[#555] leading-snug">AI-resolved conversations are outperforming human-handled by <span className="font-semibold text-[#0A0A0A]">0.7 points</span>.</div>
      </div>

      {/* Action Queue */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/actions')}>
        <div className="text-xs font-medium text-[#999999] uppercase tracking-wider mb-3">Action Queue</div>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-4xl font-[800] text-[#7C6FF7] tracking-tight">{pendingCount}</span>
          <span className="text-sm text-[#555555]">items to review</span>
        </div>
        <div className="text-xs text-[#999999] mb-6">{totalTicketsAffected} tickets affected across {pendingCount} {pendingCount === 1 ? 'category' : 'categories'}</div>
        <button
          onClick={(e) => { e.stopPropagation(); navigate('/actions') }}
          className="bg-[#7C6FF7] text-white rounded-full px-5 py-2 font-semibold text-xs hover:bg-[#6B5DE6] transition-colors cursor-pointer"
        >
          Review queue →
        </button>
      </div>
    </div>
  )
}
