import { useState } from 'react'
import { recommendations } from '../../data/acmeCorp'
import Toast from '../../components/ui/Toast'

const typeColors = {
  kb_gap:          { bg: '#FEF2F2', text: '#DC2626', border: '#FECACA' },
  doc_improvement: { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
  ai_suggestion:   { bg: '#F0EFFE', text: '#7C6FF7', border: '#DDD6FE' },
  info_needed:     { bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA' },
}

const impactLabels = {
  deflection: { label: 'Deflection', color: '#7C6FF7' },
  csat:       { label: 'CSAT',       color: '#D97706' },
  both:       { label: 'Deflection + CSAT', color: '#16A34A' },
}

export default function Step3ActionQueue({ approvedRecs, skippedRecs, onApprove, onSkip, onNext }) {
  const [toast, setToast] = useState(null)

  const approvedCount = approvedRecs.length
  const totalTickets = recommendations.reduce((sum, r) => sum + r.ticketsAffected, 0)

  const handleApprove = (rec) => {
    onApprove(rec.id)
    setToast(`Added to your queue — will be ready when your agent goes live`)
  }

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-2xl font-[800] tracking-[-0.02em] text-[#0A0A0A] mb-2">
        Here's what we found in your tickets
      </h1>
      <p className="text-sm text-[#555555] mb-4 max-w-xl">
        Based on your last 90 days of tickets, here's what's probably missing, what we can configure, and where we need your input.
      </p>

      {/* Context banner */}
      <div className="bg-[#F0EFFE] rounded-2xl p-4 mb-6 flex items-start gap-3">
        <div className="w-5 h-5 rounded-full bg-[#7C6FF7] flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1v4M5 7v1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </div>
        <p className="text-sm text-[#555555]">
          These findings come from patterns in your historical tickets. Acting on them before go-live means your AI starts with context it wouldn't otherwise have.
        </p>
      </div>

      {/* Running tally */}
      <div className="sticky top-0 z-10 bg-[#F7F7F7] py-3 mb-4">
        <div className="bg-white rounded-full border border-[#E5E5E5] shadow-sm px-6 py-3">
          <p className="text-sm text-[#555555] text-center">
            <span className="font-semibold text-[#0A0A0A]">{totalTickets.toLocaleString()} tickets</span> across these findings — select the ones that look right to add them to your queue
          </p>
        </div>
      </div>

      {/* Recommendation cards */}
      <div className="space-y-4 mb-8">
        {recommendations.map(rec => {
          const isApproved = approvedRecs.includes(rec.id)
          const tColors = typeColors[rec.type] || typeColors.kb_gap
          const impact = impactLabels[rec.impact] || impactLabels.deflection
          return (
            <div
              key={rec.id}
              className={`bg-white rounded-2xl border shadow-sm p-6 transition-all duration-300
                ${isApproved ? 'border-l-4 border-l-[#16A34A] border-[#E5E5E5]' : 'border-[#E5E5E5]'}
              `}
            >
              {/* Header badges */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="text-xs font-semibold text-[#7C6FF7] bg-[#F0EFFE] rounded-full px-2.5 py-0.5">
                  #{rec.priority}
                </span>
                <span
                  className="text-xs font-medium rounded-full px-2.5 py-0.5"
                  style={{ backgroundColor: tColors.bg, color: tColors.text }}
                >
                  {rec.typeLabel}
                </span>
                <span className="text-xs font-medium text-[#555555] bg-neutral-100 rounded-full px-2.5 py-0.5">
                  {rec.category}
                </span>
                <span
                  className="text-xs font-medium rounded-full px-2.5 py-0.5 ml-auto"
                  style={{ color: impact.color }}
                >
                  Improves {impact.label}
                </span>
              </div>

              {/* Title + detail */}
              <h4 className="text-[15px] font-semibold text-[#0A0A0A] mb-2">{rec.title}</h4>
              <p className="text-sm text-[#555555] mb-4 leading-relaxed">{rec.detail}</p>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-neutral-50 rounded-xl p-3 text-center">
                  <div className="text-lg font-bold text-[#0A0A0A]">{rec.ticketsAffected.toLocaleString()}</div>
                  <div className="text-[10px] text-[#555555] font-medium">tickets impacted</div>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3 text-center">
                  <div className="text-lg font-bold text-[#0A0A0A]">{rec.confidenceScore}%</div>
                  <div className="text-[10px] text-[#555555] font-medium">confidence</div>
                </div>
              </div>

              {/* Fix description */}
              <div className="bg-neutral-50 rounded-xl p-4 mb-4 border border-neutral-100">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-[#999999] uppercase tracking-wider">{rec.fixType}</span>
                </div>
                <p className="text-sm text-[#0A0A0A]">{rec.fix}</p>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-end gap-3">
                {isApproved ? (
                  <span className="inline-flex items-center gap-1.5 bg-[#F0FDF4] text-[#16A34A] rounded-full px-5 py-2.5 font-semibold text-sm">
                    ✓ Accepted
                  </span>
                ) : (
                  <>
                    <button
                      onClick={() => onSkip(rec.id)}
                      className="border border-neutral-300 text-neutral-800 rounded-full px-6 py-2.5 font-semibold text-sm hover:bg-neutral-50 transition-colors cursor-pointer"
                    >
                      Review later
                    </button>
                    <button
                      onClick={() => handleApprove(rec)}
                      className="bg-[#7C6FF7] text-white rounded-full px-6 py-2.5 font-semibold text-sm hover:bg-[#6B5DE6] transition-colors cursor-pointer"
                    >
                      Accept change
                    </button>
                  </>
                )}
              </div>

              {/* Skipped message */}
              {skippedRecs.includes(rec.id) && !isApproved && (
                <div className="mt-3 text-xs text-[#999999] italic">
                  Saved to Action Queue — you'll see this when you go live.
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* CTA */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-[#999999]">
          {approvedCount === 0 && 'Approve at least 1 improvement to continue'}
        </div>
        <button
          onClick={onNext}
          disabled={approvedCount === 0}
          className={`rounded-full px-8 py-3 font-semibold text-sm transition-colors
            ${approvedCount > 0
              ? 'bg-black text-white hover:bg-neutral-800 cursor-pointer'
              : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
            }`}
        >
          Start your trial →
        </button>
      </div>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}
