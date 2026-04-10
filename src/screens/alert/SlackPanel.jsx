import { useNavigate } from 'react-router-dom'
import { liveFindings, customer } from '../../data/acmeCorp'

const finding = liveFindings[0]

export default function SlackPanel({ state, onLooksRight, onSkip, onReset }) {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col h-full min-h-screen">
      {/* Panel label + reset */}
      <div className="flex items-center justify-between px-5 py-3 bg-white border-b border-[#E5E5E5]">
        <span className="text-xs text-[#999999]">Sarah receives this in Slack</span>
        <button onClick={onReset} className="text-[10px] text-[#999999] hover:text-[#0A0A0A] transition-colors cursor-pointer border border-[#E5E5E5] rounded px-2 py-0.5">
          Reset demo
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Slack sidebar */}
        <div className="w-[180px] bg-[#4A154B] flex-shrink-0 p-4">
          <div className="text-white text-sm font-bold mb-1"># cx-ops</div>
          <div className="text-white/60 text-xs">Messages</div>
        </div>

        {/* Slack message area */}
        <div className="flex-1 bg-white flex flex-col">
          {/* Channel header */}
          <div className="px-5 py-3 border-b border-[#E5E5E5] flex items-center justify-between">
            <div>
              <div className="text-[#1D1C1D] text-sm font-bold"># cx-ops</div>
              <div className="text-[#616061] text-[10px]">Decagon bot messages for {customer.name} trial</div>
            </div>
            <div className="flex items-center gap-3 text-[#616061]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5"/><path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5"/><path d="M7 4v3M7 9v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {/* Bot message */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded bg-[#7C6FF7] flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">D</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[#1D1C1D] text-sm font-bold">Decagon</span>
                  <span className="text-[10px] text-[#616061] bg-[#ECECEC] rounded px-1.5 py-0.5 font-medium">APP</span>
                  <span className="text-[10px] text-[#616061]">Today at 9:14 AM</span>
                </div>

                {/* Attachment card */}
                <div className={`border border-[#E5E5E5] rounded-lg overflow-hidden transition-opacity duration-300 ${state === 'skipped' ? 'opacity-40' : ''}`}>
                  <div className="flex">
                    <div className="w-[3px] bg-[#7C6FF7] flex-shrink-0" />
                    <div className="bg-[#F8F8F8] p-4 flex-1">
                      <div className="text-[#1D1C1D] text-sm font-medium mb-0.5">New finding in your queue</div>
                      <div className="text-[#616061] text-xs mb-3">{customer.name} Trial · Day {finding.surfacedDay}</div>
                      <div className="text-[#1D1C1D] text-[13px] mb-3 leading-relaxed">
                        We noticed a pattern in this week's conversations that's worth your attention.
                      </div>
                      {/* Inner detail box */}
                      <div className="bg-white rounded-lg border border-[#E5E5E5] p-3 mb-3">
                        <div className="text-[#616061] text-[10px] uppercase tracking-wider mb-1">{finding.category}</div>
                        <div className="text-[#1D1C1D] text-sm font-semibold mb-2">{finding.title}</div>
                        <div className="text-[#616061] text-xs">
                          {finding.ticketsAffected} tickets affected  ·  {finding.confidenceScore}% confidence
                        </div>
                        <div className="text-[#7C6FF7] text-xs mt-1">Moves: deflection rate</div>
                      </div>

                      {/* Buttons — only in State A */}
                      {state === 'initial' && (
                        <div className="flex items-center gap-2">
                          <button onClick={onLooksRight} className="bg-[#007A5A] text-white text-sm font-medium px-3 py-1.5 rounded border border-[#007A5A] hover:bg-[#006A4E] cursor-pointer transition-colors">
                            Accept change
                          </button>
                          <button onClick={() => navigate('/alert-demo/detail')} className="bg-white text-[#1D1C1D] text-sm font-medium px-3 py-1.5 rounded border border-[#D0D0D0] hover:bg-[#F8F8F8] cursor-pointer transition-colors">
                            See details
                          </button>
                          <button onClick={onSkip} className="bg-transparent text-[#616061] text-sm font-medium px-3 py-1.5 rounded hover:bg-[#ECECEC] cursor-pointer transition-colors">
                            Skip
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* State B: Confirmation line */}
                {state === 'approved' && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#616061] animate-fade-in-up">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span>Sarah Chen accepted this change</span>
                    <span className="text-[#999]">just now</span>
                  </div>
                )}

                {/* Slack reactions area */}
                {state === 'initial' && (
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-[#616061]">
                    <span className="hover:text-[#1D1C1D] cursor-pointer transition-colors">Add reaction</span>
                    <span className="hover:text-[#1D1C1D] cursor-pointer transition-colors">Reply in thread</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bot reply — State B (approved) */}
            {state === 'approved' && (
              <div className="flex items-start gap-3 animate-fade-in-up">
                <div className="w-9 h-9 rounded bg-[#7C6FF7] flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">D</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#1D1C1D] text-sm font-bold">Decagon</span>
                    <span className="text-[10px] text-[#616061] bg-[#ECECEC] rounded px-1.5 py-0.5 font-medium">APP</span>
                    <span className="text-[10px] text-[#616061]">just now</span>
                  </div>
                  <p className="text-[#1D1C1D] text-[13px] leading-relaxed">
                    Got it, Sarah. Added to your queue — we'll get started.
                    You can track progress in your Trial Dashboard.{' '}
                    <button onClick={() => navigate('/dashboard')} className="text-[#1264A3] hover:underline cursor-pointer">View dashboard →</button>
                  </p>
                </div>
              </div>
            )}

            {/* Bot reply — Skipped */}
            {state === 'skipped' && (
              <div className="flex items-start gap-3 animate-fade-in-up">
                <div className="w-9 h-9 rounded bg-[#7C6FF7] flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">D</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#1D1C1D] text-sm font-bold">Decagon</span>
                    <span className="text-[10px] text-[#616061] bg-[#ECECEC] rounded px-1.5 py-0.5 font-medium">APP</span>
                    <span className="text-[10px] text-[#616061]">just now</span>
                  </div>
                  <p className="text-[#1D1C1D] text-[13px] leading-relaxed">
                    Got it — we'll keep this in your queue. You can review it from your dashboard anytime.{' '}
                    <button onClick={() => navigate('/dashboard')} className="text-[#1264A3] hover:underline cursor-pointer">View dashboard →</button>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
