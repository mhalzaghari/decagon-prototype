import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Toast from '../../components/ui/Toast'

const gaps = [
  { category: 'Order Status', gap: 'No documentation for delivery estimate lookup', tickets: 847 },
  { category: 'Cancellations', gap: 'Cancellation flow not documented in KB', tickets: 189 },
  { category: 'Billing', gap: 'No guidance for partial refund requests', tickets: 214 },
  { category: 'Account Access', gap: '2FA recovery steps not in knowledge base', tickets: 312 },
  { category: 'Product Returns', gap: 'Return policy details missing from docs', tickets: 389 },
]

export default function Step3Findings() {
  const navigate = useNavigate()
  const [fixAAccepted, setFixAAccepted] = useState(false)
  const [fixBValue, setFixBValue] = useState('')
  const [fixBSubmitted, setFixBSubmitted] = useState(false)
  const [toast, setToast] = useState(null)

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-2xl font-[800] tracking-[-0.02em] text-[#0A0A0A] mb-2">
        Here's what we found
      </h1>
      <p className="text-sm text-[#555555] mb-8 max-w-xl">
        We looked at 90 days of tickets and pulled out patterns your AI agent needs to know about before day one.
      </p>

      {/* ── Section 1: Where we see gaps ── */}
      <div className="mb-10">
        <div className="text-[11px] font-medium text-[#999] uppercase tracking-wider mb-4">Where we see gaps</div>
        <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
          {gaps.map((g, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-5 py-3.5 cursor-pointer hover:bg-[#FAFAFA] transition-colors
                ${i > 0 ? 'border-t border-neutral-100' : ''}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-5 text-xs font-semibold text-[#999] text-right flex-shrink-0">{i + 1}</span>
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-[#0A0A0A]">{g.category}</span>
                  <span className="text-sm text-[#555] ml-1.5">— {g.gap}</span>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#999] flex-shrink-0 ml-4">{g.tickets.toLocaleString()} tickets</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Section 2: One suggested fix ── */}
      <div className="mb-10">
        <div className="text-[11px] font-medium text-[#999] uppercase tracking-wider mb-4">What we can do about it</div>

        {/* Variant A — we have enough info */}
        <div className={`bg-white rounded-2xl border shadow-sm p-6 mb-4 transition-all duration-300
          ${fixAAccepted ? 'border-[#16A34A] bg-[#F0FDF4]/30' : 'border-[#E5E5E5]'}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-medium text-white bg-[#7C6FF7] rounded-full px-2 py-0.5">We can handle this</span>
          </div>
          <h3 className="text-[15px] font-semibold text-[#0A0A0A] mt-2 mb-2">Delivery estimate lookup</h3>
          <p className="text-sm text-[#555] leading-relaxed mb-4">
            Based on your docs, we can update the knowledge base to include delivery estimate lookup steps.
            Your agent will be able to handle these conversations on day one — no action needed from you.
          </p>
          {fixAAccepted ? (
            <div className="flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7l3.5 3.5 5.5-5.5" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Accepted — we'll have this ready for go-live
            </div>
          ) : (
            <button
              onClick={() => { setFixAAccepted(true); setToast('Accepted — we\'ll configure this before go-live') }}
              className="bg-black text-white rounded-full px-5 py-2 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Accept
            </button>
          )}
        </div>

        {/* Variant B — we need their input */}
        <div className={`bg-white rounded-2xl border shadow-sm p-6 transition-all duration-300
          ${fixBSubmitted ? 'border-[#16A34A] bg-[#F0FDF4]/30' : 'border-[#E5E5E5]'}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-medium text-[#D97706] bg-[#FFFBEB] rounded-full px-2 py-0.5">We need your input</span>
          </div>
          <h3 className="text-[15px] font-semibold text-[#0A0A0A] mt-2 mb-2">Subscription cancellation flow</h3>
          <p className="text-sm text-[#555] leading-relaxed mb-4">
            We're seeing 189 tickets about subscription cancellations but your docs don't cover this flow.
            Can you walk us through the process so we can train the agent?
          </p>
          {fixBSubmitted ? (
            <div className="flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7l3.5 3.5 5.5-5.5" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Got it — we'll incorporate this into the agent's training
            </div>
          ) : (
            <div>
              <textarea
                value={fixBValue}
                onChange={e => setFixBValue(e.target.value)}
                placeholder="e.g. Customer calls in, we check if they're in a contract, if not we process immediately and send confirmation..."
                className="w-full border border-[#E5E5E5] rounded-xl p-3 text-sm text-[#0A0A0A] leading-relaxed resize-none focus:outline-none focus:border-[#7C6FF7] transition-colors mb-3"
                rows={3}
              />
              <button
                onClick={() => { if (fixBValue.trim()) { setFixBSubmitted(true); setToast('Thanks — we\'ll use this to train the agent') } }}
                disabled={!fixBValue.trim()}
                className={`rounded-full px-5 py-2 font-semibold text-sm transition-colors cursor-pointer
                  ${fixBValue.trim() ? 'bg-black text-white hover:bg-neutral-800' : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'}`}
              >
                Submit
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Section 3: What we'll watch ── */}
      <div className="mb-10">
        <div className="text-[11px] font-medium text-[#999] uppercase tracking-wider mb-4">What we'll watch during your trial</div>
        <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
          <p className="text-sm text-[#555] leading-relaxed">
            During your trial we'll pay closest attention to <span className="font-semibold text-[#0A0A0A]">billing</span> and <span className="font-semibold text-[#0A0A0A]">order status</span> conversations.
            These have the lowest confidence for deflection and the most room to improve.
            We'll also flag any conversation in these categories where the agent should connect the customer to a human rather than attempt a resolution.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-black text-white rounded-full px-8 py-3 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          Go to your dashboard →
        </button>
      </div>

      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}
