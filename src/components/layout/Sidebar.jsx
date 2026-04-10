import { useNavigate, useLocation } from 'react-router-dom'
import { customer, trialState } from '../../data/acmeCorp'

const NavIcon = ({ type }) => {
  const icons = {
    overview: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg>,
    conversations: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M14 10a1 1 0 01-1 1H5l-3 3V3a1 1 0 011-1h10a1 1 0 011 1v7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    alert: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 5.5a4 4 0 00-8 0c0 4-1.5 5.5-1.5 5.5h11S12 9.5 12 5.5M9.5 13a1.5 1.5 0 01-3 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    actions: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8.5 1L2 9h5l-.5 6L13 7H8l.5-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    analytics: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 14V8M6 14V4M10 14V6M14 14V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    settings: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/><path d="M13.5 8a5.5 5.5 0 01-.3 1.8l1.3.7-.8 1.4-1.3-.7a5.5 5.5 0 01-1.4 1.3l.3 1.4-1.6.3-.3-1.4a5.5 5.5 0 01-1.8 0l-.3 1.4-1.6-.3.3-1.4a5.5 5.5 0 01-1.4-1.3l-1.3.7-.8-1.4 1.3-.7a5.5 5.5 0 010-3.6L2.5 5.5l.8-1.4 1.3.7A5.5 5.5 0 016 3.5l-.3-1.4 1.6-.3.3 1.4a5.5 5.5 0 011.8 0l.3-1.4 1.6.3-.3 1.4a5.5 5.5 0 011.4 1.3l1.3-.7.8 1.4-1.3.7a5.5 5.5 0 01.3 1.8z" stroke="currentColor" strokeWidth="1.2"/></svg>,
  }
  return icons[type] || null
}

const navItems = [
  { label: 'Overview', icon: 'overview', path: '/dashboard' },
  { label: 'Conversations', icon: 'conversations', path: '/conversations' },
  { label: 'Alert Demo', icon: 'alert', path: '/alert-demo', dot: true },
  { label: 'Action Queue', icon: 'actions', path: '/actions' },
  { label: 'Analytics', icon: 'analytics', path: '/analytics' },
  { label: 'Settings', icon: 'settings', path: '/settings' },
]

export default function Sidebar({ actionQueueBadge }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-black flex flex-col z-50">
      {/* Logo */}
      <div className="px-5 pt-6 pb-8">
        <div
          className="flex items-center gap-2.5 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="2" y="2" width="11" height="11" rx="2" fill="white" opacity="0.9"/>
            <rect x="15" y="2" width="11" height="11" rx="2" fill="white" opacity="0.7"/>
            <rect x="2" y="15" width="11" height="11" rx="2" fill="white" opacity="0.7"/>
            <rect x="15" y="15" width="11" height="11" rx="2" fill="white" opacity="0.5"/>
          </svg>
          <span className="text-white font-bold text-lg tracking-tight">decagon</span>
        </div>
      </div>

      {/* Trial Badge */}
      <div className="px-5 mb-6">
        <span className="inline-flex items-center gap-1.5 bg-[#7C6FF7] text-white text-xs font-medium rounded-full px-3 py-1">
          <span>✦</span> Trial Accelerator
        </span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-0.5 cursor-pointer
                ${isActive
                  ? 'text-white bg-white/10'
                  : 'text-neutral-500 hover:text-white hover:bg-white/5'
                }`}
            >
              <NavIcon type={item.icon} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.label === 'Action Queue' && actionQueueBadge > 0 && (
                <span className="bg-[#7C6FF7] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {actionQueueBadge}
                </span>
              )}
              {item.dot && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C6FF7] inline-block" />
              )}
            </button>
          )
        })}
      </nav>

      {/* CSM View link */}
      <div className="px-3 mb-3">
        <div className="border-t border-neutral-800 pt-3">
          <button
            onClick={() => navigate('/csm')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer
              ${location.pathname === '/csm' ? 'text-white bg-white/10' : 'text-neutral-500 hover:text-white hover:bg-white/5'}`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 8a3 3 0 100-6 3 3 0 000 6zM2 14a6 6 0 0112 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            CSM View
          </button>
        </div>
      </div>

      {/* Customer Badge */}
      <div className="px-5 pb-6">
        <div className="border border-neutral-800 rounded-xl p-3">
          <div className="text-xs text-neutral-500 mb-1">Current trial</div>
          <div className="text-sm text-white font-semibold">{customer.name}</div>
          <div className="text-xs text-neutral-500 mt-1.5">Day {trialState.currentDay} of {trialState.totalDays}</div>
          <div className="h-1 bg-neutral-800 rounded-full mt-1.5 overflow-hidden">
            <div className="h-full bg-[#7C6FF7] rounded-full" style={{ width: `${(trialState.currentDay / trialState.totalDays) * 100}%` }} />
          </div>
          <div className="text-[10px] text-neutral-600 mt-1">{trialState.daysRemaining} days remaining</div>
        </div>
      </div>
    </aside>
  )
}
