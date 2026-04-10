import { trialState, customer } from '../../data/acmeCorp'

export default function TopBar() {
  const pct = (trialState.currentDay / trialState.totalDays) * 100

  return (
    <div className="bg-white border-b border-neutral-200 px-8 py-4 flex items-center justify-between">
      {/* Left: breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#999999]">
        <span className="inline-flex items-center gap-1 text-[#7C6FF7] font-medium">
          <span>✦</span> Trial Accelerator
        </span>
        <span>/</span>
        <span>Overview</span>
      </div>

      {/* Center: Trial Health Score */}
      <div className="flex items-center gap-4">
        <div className="text-right mr-2">
          <div className="text-[10px] font-medium text-[#999999] uppercase tracking-wider">Trial Health</div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-[800] text-[#0A0A0A] tracking-tight leading-none">{trialState.trialHealthScore}</span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-[#16A34A]">{trialState.trialHealthLabel}</span>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 8V2M2 4l3-3 3 3" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div className="w-24 h-1.5 bg-neutral-100 rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-[#7C6FF7] rounded-full" style={{ width: `${trialState.trialHealthScore}%` }} />
            </div>
            <div className="text-[10px] text-[#555] mt-0.5">On track to hit 80% deflection by Day 30.</div>
          </div>
        </div>
      </div>

      {/* Right: Day counter */}
      <div className="text-right">
        <div className="text-sm font-semibold text-[#0A0A0A]">Day {trialState.currentDay} of {trialState.totalDays}</div>
        <div className="w-32 h-1.5 bg-neutral-100 rounded-full mt-1.5 overflow-hidden ml-auto">
          <div className="h-full bg-[#7C6FF7] rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="text-[10px] text-[#999999] mt-1">Trial ends {customer.trialEndDate}</div>
      </div>
    </div>
  )
}
