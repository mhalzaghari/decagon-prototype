import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { csmProfile } from '../../data/acmeCorp'
import NudgeModal from './NudgeModal'

const healthColor = (s) => s >= 75 ? '#16A34A' : s >= 50 ? '#D97706' : '#DC2626'
const trendArrow = { up: '↑', down: '↓', flat: '→' }
const trendColor = { up: '#16A34A', down: '#DC2626', flat: '#999999' }

export default function AccountDrawer({ account, onClose, onNudgeSent }) {
  const navigate = useNavigate()
  const [showNudge, setShowNudge] = useState(false)
  if (!account) return null

  const deflDelta = account.deflectionCurrent - account.deflectionBaseline
  const csatDelta = account.csatCurrent != null && account.csatBaseline != null
    ? (account.csatCurrent - account.csatBaseline).toFixed(1)
    : null
  const csatDown = csatDelta !== null && parseFloat(csatDelta) < 0

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-black/20" onClick={onClose} />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-[400px] bg-white shadow-xl z-50 flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E5]">
          <h3 className="text-[15px] font-semibold text-[#0A0A0A]">{account.name}</h3>
          <button onClick={onClose} className="text-[#999] hover:text-[#0A0A0A] cursor-pointer transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Contact + timeline */}
          <div>
            <div className="text-sm text-[#555]">{account.contact} · {account.contactRole}</div>
            <div className="text-xs text-[#999] mt-0.5">Day {account.currentDay} of {account.totalDays} · {account.daysRemaining} days remaining</div>
          </div>

          {/* Health */}
          <div className="flex items-center gap-3">
            <div className="text-3xl font-[800] tracking-tight" style={{ color: healthColor(account.healthScore) }}>{account.healthScore}</div>
            <div>
              <div className="text-sm font-semibold" style={{ color: healthColor(account.healthScore) }}>{account.healthLabel}</div>
              <span className="text-xs font-semibold" style={{ color: trendColor[account.healthTrend] }}>{trendArrow[account.healthTrend]}</span>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-neutral-50 rounded-xl p-3">
              <div className="text-[10px] text-[#999] uppercase tracking-wider font-medium mb-1">Deflection</div>
              <div className="text-lg font-[800] text-[#0A0A0A]">{account.deflectionCurrent}%</div>
              <div className="text-xs text-[#16A34A] font-medium">+{deflDelta}pts</div>
            </div>
            <div className="bg-neutral-50 rounded-xl p-3">
              <div className="text-[10px] text-[#999] uppercase tracking-wider font-medium mb-1">CSAT</div>
              <div className="text-lg font-[800] text-[#0A0A0A]">{account.csatCurrent ?? '—'}</div>
              {csatDelta !== null && (
                <div className={`text-xs font-medium ${csatDown ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
                  {csatDown ? '' : '+'}{csatDelta} since baseline
                </div>
              )}
            </div>
          </div>

          {/* Queue */}
          {account.queuePending > 0 && (
            <div>
              <div className="text-[10px] text-[#999] uppercase tracking-wider font-medium mb-2">Queue items ({account.queuePending} pending)</div>
              {account.queueOldestDays > 3 && (
                <div className="text-xs text-[#DC2626] font-medium mb-2">Oldest item: {account.queueOldestDays} days unactioned</div>
              )}
              <div className="bg-neutral-50 rounded-xl p-3 text-sm text-[#555]">
                {account.queuePending} items awaiting review · Last activity: {account.lastActivity || account.lastCustomerAction}
              </div>
            </div>
          )}
          {account.queuePending === 0 && (
            <div className="bg-[#F0FDF4] rounded-xl p-3 text-sm text-[#16A34A] font-medium">Queue clear — no pending items</div>
          )}

          {/* Category + Channel breakdown */}
          {account.categoryBreakdown && account.categoryBreakdown.length > 0 && (
            <div>
              <div className="text-[10px] text-[#999] uppercase tracking-wider font-medium mb-2">Category / Channel breakdown</div>
              <div className="bg-neutral-50 rounded-xl overflow-hidden">
                {account.categoryBreakdown.map((cat, i) => (
                  <div key={i} className={`flex items-center justify-between px-3 py-2.5 ${i > 0 ? 'border-t border-neutral-100' : ''}`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${cat.deflection >= 60 ? 'bg-[#16A34A]' : cat.deflection >= 40 ? 'bg-[#D97706]' : 'bg-[#DC2626]'}`} />
                      <span className="text-sm font-medium text-[#0A0A0A]">{cat.name}</span>
                      <span className="text-[10px] text-[#999]">{cat.channel}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-[#0A0A0A]">{cat.deflection}%</span>
                      <span className="text-[10px] text-[#999] ml-1.5">{cat.tickets} tickets</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-[#E5E5E5] flex items-center gap-3">
          <button onClick={() => setShowNudge(true)} className="bg-[#7C6FF7] text-white rounded-full px-5 py-2 font-semibold text-sm hover:bg-[#6B5DE6] transition-colors cursor-pointer">
            Send nudge →
          </button>
          <button onClick={() => navigate('/dashboard')} className="border border-neutral-300 text-neutral-800 rounded-full px-5 py-2 font-semibold text-sm hover:bg-neutral-50 transition-colors cursor-pointer">
            Open full dashboard →
          </button>
        </div>
      </div>

      {showNudge && (
        <NudgeModal
          account={account}
          csmName={csmProfile.name}
          onClose={() => setShowNudge(false)}
          onSend={() => { setShowNudge(false); onNudgeSent(account) }}
        />
      )}
    </>
  )
}
