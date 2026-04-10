import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { liveFindings } from '../../data/acmeCorp'
import Sidebar from '../../components/layout/Sidebar'
import Toast from '../../components/ui/Toast'

const finding = liveFindings[0]

export default function FindingDetailPage() {
  const navigate = useNavigate()
  const [actioned, setActioned] = useState(false)
  const [toast, setToast] = useState(null)

  const handleAddToQueue = () => {
    setActioned(true)
    setToast('Added to queue')
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar actionQueueBadge={actioned ? 1 : 2} />

      <main className="ml-[240px] flex-1 min-h-screen bg-[#F7F7F7]">
        <div className="max-w-[700px] mx-auto px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <button onClick={() => navigate('/alert-demo')} className="text-xs text-[#7C6FF7] font-medium cursor-pointer hover:text-[#6B5DE6] transition-colors">
              ← Back to Slack demo
            </button>
          </div>

          <div className="mb-1">
            <h2 className="text-lg font-bold text-[#0A0A0A] tracking-[-0.02em]">Finding Detail</h2>
            <p className="text-xs text-[#999999]">Surfaced Day {finding.surfacedDay} · {finding.category}</p>
          </div>

          {/* Finding card */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 mt-4">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="text-xs font-medium text-[#555555] bg-neutral-100 rounded-full px-2.5 py-0.5">{finding.category}</span>
              <span className="text-xs font-medium text-[#D97706] bg-[#FFFBEB] rounded-full px-2.5 py-0.5">{finding.fixType}</span>
              <span className="text-xs font-medium text-[#7C6FF7] bg-[#F0EFFE] rounded-full px-2.5 py-0.5">Moves deflection rate</span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-[#0A0A0A] mb-4">{finding.title}</h3>

            {/* What we observed */}
            <div className="mb-4">
              <div className="text-[11px] font-medium text-[#999999] uppercase tracking-wider mb-2">What we observed</div>
              <p className="text-sm text-[#555555] leading-relaxed">{finding.observation}</p>
            </div>

            {/* What we suggest */}
            <div className="mb-4">
              <div className="text-[11px] font-medium text-[#999999] uppercase tracking-wider mb-2">What we suggest</div>
              <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100">
                <p className="text-sm text-[#0A0A0A] leading-relaxed">{finding.suggestion}</p>
              </div>
            </div>

            {/* Why we're confident */}
            <div>
              <div className="text-[11px] font-medium text-[#999999] uppercase tracking-wider mb-2">Why we're confident</div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-neutral-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-[800] text-[#0A0A0A]">{finding.confidenceScore}%</div>
                  <div className="text-[10px] text-[#555555] font-medium">Confidence</div>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-[800] text-[#0A0A0A]">{finding.ticketsAffected}</div>
                  <div className="text-[10px] text-[#555555] font-medium">tickets this week</div>
                </div>
              </div>
              <p className="text-xs text-[#555555]">Pattern detected across 6 consecutive days. All {finding.ticketsAffected} escalations matched the same failure mode.</p>
            </div>
          </div>

          {/* What this moves */}
          <div className="mt-5">
            <div className="text-[11px] font-medium text-[#999999] uppercase tracking-wider mb-3">What acting on this moves</div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="bg-white rounded-xl border-2 border-[#7C6FF7] p-4">
                <div className="flex items-center gap-2 mb-1">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 11V3M4 5l3-3 3 3" stroke="#7C6FF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span className="text-sm font-semibold text-[#7C6FF7]">Deflection rate</span>
                </div>
                <div className="text-xs text-[#555555]">Primary impact</div>
              </div>
              <div className="bg-white rounded-xl border border-[#E5E5E5] p-4">
                <div className="flex items-center gap-2 mb-1">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/><path d="M8 4l3 3-3 3" stroke="#999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span className="text-sm font-semibold text-[#999999]">CSAT</span>
                </div>
                <div className="text-xs text-[#555555]">Indirect</div>
              </div>
            </div>
            <p className="text-xs text-[#555555] leading-relaxed">
              When the AI can answer partial refund questions end-to-end, fewer conversations need a human. CSAT may improve secondarily as resolution time drops.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 mt-6">
            {actioned ? (
              <div className="flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Added to queue
              </div>
            ) : (
              <>
                <button onClick={handleAddToQueue} className="bg-black text-white rounded-full px-6 py-2.5 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer">
                  Add to queue
                </button>
                <button onClick={() => navigate('/alert-demo')} className="border border-neutral-300 text-neutral-800 rounded-full px-6 py-2.5 font-semibold text-sm hover:bg-neutral-50 transition-colors cursor-pointer">
                  Skip for now
                </button>
              </>
            )}
          </div>
        </div>
      </main>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}
