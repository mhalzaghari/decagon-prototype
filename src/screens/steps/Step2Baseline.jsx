import { baseline, importStats } from '../../data/acmeCorp'

export default function Step2Baseline({ onNext }) {
  return (
    <div className="animate-fade-in-up">
      <h1 className="text-2xl font-[800] tracking-[-0.02em] text-[#0A0A0A] mb-2">
        Here's what we learned
      </h1>
      <p className="text-sm text-[#555555] mb-8 max-w-xl">
        We analyzed {importStats.totalTickets.toLocaleString()} tickets from the last 3 months. Here's your current support profile — all human-handled today.
      </p>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Ticket Volume */}
        <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
          <div className="text-xs font-medium text-[#999999] uppercase tracking-wider mb-3">Daily Volume</div>
          <div className="text-4xl font-[800] text-[#0A0A0A] tracking-tight mb-1">{baseline.ticketsPerDay}</div>
          <div className="text-xs text-[#999999] mb-4">tickets per day</div>
          <div className="text-sm text-[#555555]">100% handled by human agents today</div>
        </div>

        {/* CSAT */}
        <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
          <div className="text-xs font-medium text-[#999999] uppercase tracking-wider mb-3">CSAT Score</div>
          <div className="text-4xl font-[800] text-[#0A0A0A] tracking-tight mb-1">{baseline.csat} <span className="text-lg font-normal text-[#999999]">/ 5</span></div>
          <div className="text-xs text-[#999999] mb-4">current</div>
          <div className="flex gap-1 mb-2">
            {[1,2,3,4,5].map(star => (
              <svg key={star} width="20" height="20" viewBox="0 0 20 20" fill={star <= Math.floor(baseline.csat) ? '#D97706' : star <= baseline.csat + 0.5 ? '#D97706' : '#E5E5E5'}>
                <path d="M10 1l2.39 4.84L17.5 6.6l-3.75 3.65.89 5.15L10 13l-4.64 2.4.89-5.15L2.5 6.6l5.11-.76L10 1z"/>
              </svg>
            ))}
          </div>
          <div className="text-xs text-[#7C6FF7] font-medium">Decagon avg: {baseline.csatBenchmark}</div>
        </div>

        {/* Avg Handle Time */}
        <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
          <div className="text-xs font-medium text-[#999999] uppercase tracking-wider mb-3">Avg Handle Time</div>
          <div className="text-4xl font-[800] text-[#0A0A0A] tracking-tight mb-1">{baseline.avgHandleTime}</div>
          <div className="text-xs text-[#999999] mb-4">per ticket</div>
          <div className="text-sm text-[#555555]">Across {importStats.totalTickets.toLocaleString()} tickets</div>
        </div>
      </div>

      {/* Benchmark callout */}
      <div className="bg-[#F0EFFE] rounded-2xl p-4 mb-8 flex items-start gap-3">
        <div className="w-5 h-5 rounded-full bg-[#7C6FF7] flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1v4M5 7v1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </div>
        <p className="text-sm text-[#555555]">
          <span className="font-semibold text-[#0A0A0A]">Decagon customers typically reach 60%+ deflection within 30 days.</span>{' '}
          Your ticket patterns suggest strong potential — especially in high-volume, repetitive categories.
        </p>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 mb-8">
        <h3 className="text-[15px] font-semibold text-[#0A0A0A] mb-5">What your customers are asking about</h3>
        <div className="space-y-4">
          {importStats.categories.map(cat => (
            <div key={cat.name}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-sm font-medium text-[#0A0A0A]">{cat.name}</span>
                </div>
                <div className="text-xs text-[#999999]">{cat.count} tickets · {cat.pct}%</div>
              </div>
              <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${cat.pct}%`, backgroundColor: cat.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-end">
        <button
          onClick={onNext}
          className="bg-black text-white rounded-full px-8 py-3 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          See what we found →
        </button>
      </div>
    </div>
  )
}
