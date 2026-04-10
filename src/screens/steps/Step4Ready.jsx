import { useNavigate } from 'react-router-dom'
import { importStats, baseline, customer } from '../../data/acmeCorp'

const timeline = [
  { day: 'Day 0', label: 'Today — Setup complete', active: true },
  { day: 'Day 7', label: 'First patterns detected from live conversations', active: false },
  { day: 'Day 14', label: 'Top gaps addressed', active: false },
  { day: 'Day 21', label: 'Improvement flywheel visible', active: false },
  { day: 'Day 30', label: 'ROI review — trial decision', active: false },
]

const ExpectIcon = ({ type }) => {
  const icons = {
    notify: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M14 6a5 5 0 0 0-10 0c0 5-2 6.5-2 6.5h14S14 11 14 6M10.5 14.5a1.7 1.7 0 0 1-3 0" stroke="#7C6FF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    quick: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M10 1L3 10h5l-1 7 7-9h-5l1-7z" stroke="#7C6FF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    trend: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 14l4-5 3 2 5-6" stroke="#7C6FF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M11 5h5v5" stroke="#7C6FF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  }
  return <div className="w-8 h-8 rounded-lg bg-[#F0EFFE] flex items-center justify-center flex-shrink-0">{icons[type]}</div>
}

const expectations = [
  { type: 'notify', text: "We'll notify you on Slack or email when we find a new pattern worth addressing" },
  { type: 'quick', text: 'Most improvements take less than 5 minutes to approve' },
  { type: 'trend', text: "You'll see your metrics start moving within the first week" },
]

export default function Step4Ready({ approvedCount }) {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-[#F0FDF4] rounded-full flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M7 16L13 22L25 10" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1 className="text-2xl font-[800] tracking-[-0.02em] text-[#0A0A0A] mb-2">
          Your trial is set up. Your first win is coming.
        </h1>
        <p className="text-sm text-[#555555] max-w-lg mx-auto">
          Decagon is live. We'll monitor every conversation, surface patterns, and bring you fixes — you just approve them.
        </p>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {/* What's been set up */}
        <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
          <h3 className="text-[15px] font-semibold text-[#0A0A0A] mb-4">What's been set up</h3>
          <div className="space-y-3">
            {[
              `${importStats.totalTickets.toLocaleString()} historical tickets analyzed`,
              `Support profile established`,
              `${approvedCount} improvement${approvedCount !== 1 ? 's' : ''} approved (ready for day one)`,
              'Watchtower monitoring enabled',
              `Alerts going to: ${customer.contactEmail}`,
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                <span className="text-[#16A34A] mt-0.5">✓</span>
                <span className="text-[#555555]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 30-day timeline */}
        <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
          <h3 className="text-[15px] font-semibold text-[#0A0A0A] mb-4">Your 30-day timeline</h3>
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <div key={i} className="flex items-start gap-3 relative">
                {/* Vertical line */}
                {i < timeline.length - 1 && (
                  <div className="absolute left-[7px] top-[18px] w-[2px] h-[28px] bg-neutral-200" />
                )}
                {/* Dot */}
                <div className={`w-4 h-4 rounded-full mt-0.5 flex-shrink-0 border-2
                  ${item.active ? 'bg-[#7C6FF7] border-[#7C6FF7]' : 'bg-white border-neutral-300'}
                `} />
                <div className="pb-4">
                  <span className="text-xs font-semibold text-[#0A0A0A]">{item.day}</span>
                  <span className="text-xs text-[#555555] ml-2">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What to expect */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 mb-8">
        <h3 className="text-[15px] font-semibold text-[#0A0A0A] mb-4">What to expect</h3>
        <div className="grid grid-cols-3 gap-6">
          {expectations.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <ExpectIcon type={item.type} />
              <p className="text-sm text-[#555555] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-black text-white rounded-full px-10 py-3.5 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          Go to your dashboard →
        </button>
      </div>
    </div>
  )
}
