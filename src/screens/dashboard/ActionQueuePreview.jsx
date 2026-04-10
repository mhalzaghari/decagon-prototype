import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { liveFindings } from '../../data/acmeCorp'

const impactEstimate = {
  'find-006': 'Est. +4pts deflection in Billing',
  'find-007': 'Est. +6pts deflection in Account Access',
}

export default function ActionQueuePreview({ approvedIds, onApprove }) {
  const navigate = useNavigate()
  const [inputValue, setInputValue] = useState('')
  const [inputSubmitted, setInputSubmitted] = useState(false)
  const pending = liveFindings.filter(f => !approvedIds.includes(f.id))

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-[#7C6FF7] text-xs font-medium">✦</span>
          <h3 className="text-[15px] font-semibold text-[#0A0A0A]">Action Queue</h3>
        </div>
        <span className="text-xs font-semibold text-[#7C6FF7] bg-[#F0EFFE] rounded-full px-2.5 py-0.5">
          {pending.length + (inputSubmitted ? 0 : 1)} to review
        </span>
      </div>

      <div className="flex-1 space-y-3">
        {liveFindings.map((finding) => {
          const isApproved = approvedIds.includes(finding.id)
          const impact = impactEstimate[finding.id]

          return (
            <div
              key={finding.id}
              className={`border rounded-xl p-4 transition-all duration-300 cursor-pointer hover:shadow-sm
                ${isApproved ? 'border-[#16A34A] bg-[#F0FDF4]/50' : 'border-[#E5E5E5]'}`}
            >
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                <span className="text-[10px] font-medium text-[#555]">{finding.category}</span>
                <span className="text-[10px] text-[#999]">{finding.fixType}</span>
                {impact && (
                  <span className="text-[10px] font-semibold text-[#7C6FF7] bg-[#F0EFFE] rounded-full px-2 py-0.5 ml-auto">
                    {impact}
                  </span>
                )}
              </div>
              <h4 className="text-sm font-semibold text-[#0A0A0A] mb-1">{finding.title}</h4>
              <p className="text-xs text-[#555] leading-relaxed mb-3">{finding.suggestion}</p>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs text-[#555]"><span className="font-semibold text-[#0A0A0A]">{finding.ticketsAffected}</span> tickets</span>
                <span className="w-px h-3 bg-neutral-200" />
                <span className="text-lg font-[800] text-[#0A0A0A]">{finding.confidenceScore}%</span>
                <span className="text-[10px] text-[#555]">confidence</span>
              </div>
              <div className="flex items-center gap-2">
                {isApproved ? (
                  <span className="text-xs font-semibold text-[#16A34A] flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Approved
                  </span>
                ) : (
                  <>
                    <button onClick={(e) => { e.stopPropagation(); onApprove(finding.id) }} className="bg-[#7C6FF7] text-white rounded-full px-4 py-1.5 font-semibold text-[11px] hover:bg-[#6B5DE6] transition-colors cursor-pointer">Accept change</button>
                    <button onClick={(e) => { e.stopPropagation(); navigate('/actions') }} className="border border-neutral-300 text-neutral-700 rounded-full px-4 py-1.5 font-semibold text-[11px] hover:bg-neutral-50 transition-colors cursor-pointer">See details</button>
                  </>
                )}
              </div>
            </div>
          )
        })}

        {/* Third card: input-required */}
        <div className={`border rounded-xl p-4 transition-all duration-300 ${inputSubmitted ? 'border-[#16A34A] bg-[#F0FDF4]/50' : 'border-[#E5E5E5]'}`}>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
            <span className="text-[10px] font-medium text-[#555]">Cancellations</span>
            <span className="text-[10px] font-semibold text-[#D97706] bg-[#FFFBEB] rounded-full px-2 py-0.5 ml-auto">We need your input</span>
          </div>
          <h4 className="text-sm font-semibold text-[#0A0A0A] mb-2">Subscription cancellation flow</h4>
          <p className="text-xs text-[#555] leading-relaxed mb-3">
            We're seeing 63 tickets about subscription cancellations but your docs don't cover this flow. Can you walk us through the process?
          </p>
          {inputSubmitted ? (
            <span className="text-xs font-semibold text-[#16A34A] flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Got it — we'll incorporate this
            </span>
          ) : (
            <div>
              <textarea
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder="e.g. Customer calls in, we check contract status..."
                className="w-full border border-[#E5E5E5] rounded-lg p-2.5 text-xs text-[#0A0A0A] resize-none focus:outline-none focus:border-[#7C6FF7] transition-colors mb-2"
                rows={2}
              />
              <button
                onClick={() => { if (inputValue.trim()) setInputSubmitted(true) }}
                disabled={!inputValue.trim()}
                className={`rounded-full px-4 py-1.5 font-semibold text-[11px] transition-colors cursor-pointer
                  ${inputValue.trim() ? 'bg-black text-white hover:bg-neutral-800' : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'}`}
              >
                Submit
              </button>
            </div>
          )}
        </div>
      </div>

      <button onClick={() => navigate('/actions')} className="mt-4 text-xs font-semibold text-[#7C6FF7] hover:text-[#6B5DE6] transition-colors cursor-pointer text-center">
        View all in Action Queue →
      </button>
    </div>
  )
}
