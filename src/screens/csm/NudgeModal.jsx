import { useState } from 'react'

export default function NudgeModal({ account, csmName, onClose, onSend }) {
  const firstName = account.contact.split(' ')[0]
  const [body, setBody] = useState(
`Hi ${firstName} — just checking in. We've surfaced ${account.queuePending} findings in your queue over the past week that could meaningfully move your deflection rate before the trial ends.

Most take less than 5 minutes to review. Happy to jump on a call if it's easier — just let me know.

— ${csmName}`
  )

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-[480px] max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E5]">
          <h3 className="text-[15px] font-semibold text-[#0A0A0A]">Send nudge</h3>
          <button onClick={onClose} className="text-[#999] hover:text-[#0A0A0A] cursor-pointer transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div className="px-6 py-4 space-y-3">
          <div>
            <label className="text-[10px] font-medium text-[#999] uppercase tracking-wider">To</label>
            <div className="text-sm text-[#0A0A0A] mt-0.5">{account.contactEmail}</div>
          </div>
          <div>
            <label className="text-[10px] font-medium text-[#999] uppercase tracking-wider">Subject</label>
            <div className="text-sm text-[#0A0A0A] mt-0.5">A quick note on your Decagon trial</div>
          </div>
          <div>
            <label className="text-[10px] font-medium text-[#999] uppercase tracking-wider">Message</label>
            <textarea
              value={body}
              onChange={e => setBody(e.target.value)}
              className="w-full mt-1 border border-[#E5E5E5] rounded-xl p-3 text-sm text-[#0A0A0A] leading-relaxed resize-none focus:outline-none focus:border-[#7C6FF7] transition-colors"
              rows={8}
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#E5E5E5]">
          <button onClick={onClose} className="border border-neutral-300 text-neutral-800 rounded-full px-5 py-2 font-semibold text-sm hover:bg-neutral-50 transition-colors cursor-pointer">
            Edit first
          </button>
          <button onClick={onSend} className="bg-black text-white rounded-full px-5 py-2 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer">
            Send
          </button>
        </div>
      </div>
    </div>
  )
}
