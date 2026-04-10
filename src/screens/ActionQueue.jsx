import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { liveFindings } from '../data/acmeCorp'
import Sidebar from '../components/layout/Sidebar'
import Toast from '../components/ui/Toast'

const impactEstimate = {
  'find-006': 'Est. +4pts deflection in Billing',
  'find-007': 'Est. +6pts deflection in Account Access',
}

export default function ActionQueue() {
  const navigate = useNavigate()
  const [approvedIds, setApprovedIds] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [inputSubmitted, setInputSubmitted] = useState(false)
  const [toast, setToast] = useState(null)

  const pendingCount = liveFindings.length - approvedIds.length + (inputSubmitted ? 0 : 1)

  const handleApprove = (id) => {
    if (!approvedIds.includes(id)) {
      setApprovedIds(prev => [...prev, id])
      setToast('Accepted — will be applied before go-live')
    }
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar actionQueueBadge={pendingCount} />
      <main className="ml-[240px] flex-1 min-h-screen bg-[#F7F7F7]">
        {/* Top bar */}
        <div className="bg-white border-b border-neutral-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#999]">
            <span className="inline-flex items-center gap-1 text-[#7C6FF7] font-medium"><span>✦</span> Trial Accelerator</span>
            <span>/</span><span className="text-[#0A0A0A] font-medium">Action Queue</span>
          </div>
          <span className="text-xs font-semibold text-[#7C6FF7] bg-[#F0EFFE] rounded-full px-3 py-1">{pendingCount} to review</span>
        </div>

        <div className="max-w-[700px] mx-auto px-8 py-8 space-y-6">
          <div>
            <h1 className="text-2xl font-[800] tracking-[-0.02em] text-[#0A0A0A] mb-2">Action Queue</h1>
            <p className="text-sm text-[#555] max-w-lg">
              These are findings from your trial. Accepting them means your AI agent gets smarter before the next conversation.
            </p>
          </div>

          {/* Finding cards */}
          {liveFindings.map((finding) => {
            const isApproved = approvedIds.includes(finding.id)
            const impact = impactEstimate[finding.id]

            return (
              <div key={finding.id} className={`bg-white rounded-2xl border shadow-sm transition-all duration-300 overflow-hidden
                ${isApproved ? 'border-[#16A34A]' : 'border-[#E5E5E5]'}`}>
                <div className="p-6">
                  {/* Header badges */}
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="text-xs font-medium text-[#555] bg-neutral-100 rounded-full px-2.5 py-0.5">{finding.category}</span>
                    <span className="text-xs font-medium text-[#D97706] bg-[#FFFBEB] rounded-full px-2.5 py-0.5">{finding.fixType}</span>
                    {impact && (
                      <span className="text-xs font-semibold text-[#7C6FF7] bg-[#F0EFFE] rounded-full px-2.5 py-0.5 ml-auto">{impact}</span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-[#0A0A0A] mb-3">{finding.title}</h3>

                  {/* Observation */}
                  <div className="mb-4">
                    <div className="text-[11px] font-medium text-[#999] uppercase tracking-wider mb-1">What we observed</div>
                    <p className="text-sm text-[#555] leading-relaxed">{finding.observation}</p>
                  </div>

                  {/* Suggestion */}
                  <div className="mb-4">
                    <div className="text-[11px] font-medium text-[#999] uppercase tracking-wider mb-1">Suggested fix</div>
                    <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100">
                      <p className="text-sm text-[#0A0A0A] leading-relaxed">{finding.suggestion}</p>
                    </div>
                  </div>

                  {/* Confidence + tickets */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-neutral-50 rounded-xl p-3 text-center">
                      <div className="text-2xl font-[800] text-[#0A0A0A]">{finding.confidenceScore}%</div>
                      <div className="text-[10px] text-[#555] font-medium">confidence</div>
                    </div>
                    <div className="bg-neutral-50 rounded-xl p-3 text-center">
                      <div className="text-2xl font-[800] text-[#0A0A0A]">{finding.ticketsAffected}</div>
                      <div className="text-[10px] text-[#555] font-medium">tickets this week</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    {isApproved ? (
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        Accepted — we'll have this ready for go-live
                      </div>
                    ) : (
                      <>
                        <button onClick={() => handleApprove(finding.id)} className="bg-black text-white rounded-full px-6 py-2.5 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer">Accept change</button>
                        <button onClick={() => navigate('/dashboard')} className="border border-neutral-300 text-neutral-800 rounded-full px-6 py-2.5 font-semibold text-sm hover:bg-neutral-50 transition-colors cursor-pointer">Skip for now</button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          {/* Input-required card */}
          <div className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all duration-300
            ${inputSubmitted ? 'border-[#16A34A]' : 'border-[#E5E5E5]'}`}>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-medium text-[#555] bg-neutral-100 rounded-full px-2.5 py-0.5">Cancellations</span>
                <span className="text-xs font-semibold text-[#D97706] bg-[#FFFBEB] rounded-full px-2.5 py-0.5 ml-auto">We need your input</span>
              </div>
              <h3 className="text-lg font-bold text-[#0A0A0A] mb-3">Subscription cancellation flow</h3>
              <div className="mb-4">
                <div className="text-[11px] font-medium text-[#999] uppercase tracking-wider mb-1">What we observed</div>
                <p className="text-sm text-[#555] leading-relaxed">We're seeing 63 tickets about subscription cancellations but your docs don't cover this flow. The AI can't resolve these without knowing your process.</p>
              </div>
              <div className="mb-4">
                <div className="text-[11px] font-medium text-[#999] uppercase tracking-wider mb-1">What we need from you</div>
                <p className="text-sm text-[#555] leading-relaxed mb-3">Can you walk us through the cancellation process so we can train the agent?</p>
                {inputSubmitted ? (
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Got it — we'll incorporate this into the agent's training
                  </div>
                ) : (
                  <div>
                    <textarea value={inputValue} onChange={e => setInputValue(e.target.value)} placeholder="e.g. Customer calls in, we check if they're in a contract, if not we process immediately and send confirmation..." className="w-full border border-[#E5E5E5] rounded-xl p-3 text-sm text-[#0A0A0A] leading-relaxed resize-none focus:outline-none focus:border-[#7C6FF7] transition-colors mb-3" rows={3} />
                    <button onClick={() => { if (inputValue.trim()) { setInputSubmitted(true); setToast('Thanks — we\'ll use this to train the agent') } }} disabled={!inputValue.trim()} className={`rounded-full px-6 py-2.5 font-semibold text-sm transition-colors cursor-pointer ${inputValue.trim() ? 'bg-black text-white hover:bg-neutral-800' : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'}`}>Submit</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Back to dashboard */}
          <div className="text-center pt-2">
            <button onClick={() => navigate('/dashboard')} className="text-xs font-semibold text-[#7C6FF7] hover:text-[#6B5DE6] transition-colors cursor-pointer">← Back to dashboard</button>
          </div>
        </div>
      </main>
      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}
