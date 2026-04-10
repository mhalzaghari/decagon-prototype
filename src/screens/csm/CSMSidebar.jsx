import { useNavigate, useLocation } from 'react-router-dom'
import { csmProfile, portfolioAccounts } from '../../data/acmeCorp'

const alertCount = portfolioAccounts.filter(a => a.alertLevel === 'urgent' || a.alertLevel === 'watch').length

export default function CSMSidebar({ onAccountClick }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-black flex flex-col z-50">
      {/* Logo */}
      <div className="px-5 pt-6 pb-6">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="2" y="2" width="11" height="11" rx="2" fill="white" opacity="0.9"/>
            <rect x="15" y="2" width="11" height="11" rx="2" fill="white" opacity="0.7"/>
            <rect x="2" y="15" width="11" height="11" rx="2" fill="white" opacity="0.7"/>
            <rect x="15" y="15" width="11" height="11" rx="2" fill="white" opacity="0.5"/>
          </svg>
          <span className="text-white font-bold text-lg tracking-tight">decagon</span>
        </div>
      </div>

      {/* Section: Customer Trials */}
      <div className="px-5 mb-2">
        <span className="text-[10px] font-medium text-neutral-600 uppercase tracking-wider">Customer Trials</span>
      </div>
      <nav className="px-3 mb-4">
        {[
          { label: 'Portfolio', path: '/csm' },
          { label: 'Accounts', path: '/csm/accounts' },
          { label: 'Alerts', path: '/csm/alerts', badge: alertCount },
        ].map(item => {
          const isActive = location.pathname === item.path
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-0.5 cursor-pointer
                ${isActive ? 'text-white bg-white/10' : 'text-neutral-500 hover:text-white hover:bg-white/5'}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : 'bg-neutral-600'}`} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge > 0 && (
                <span className="bg-[#DC2626] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Section: My Accounts */}
      <div className="px-5 mb-2">
        <span className="text-[10px] font-medium text-neutral-600 uppercase tracking-wider">My Accounts</span>
      </div>
      <nav className="px-3 flex-1 overflow-y-auto">
        {portfolioAccounts.map(acct => (
          <button
            key={acct.id}
            onClick={() => onAccountClick(acct.id)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors mb-0.5 cursor-pointer text-neutral-500 hover:text-white hover:bg-white/5"
          >
            <div className="flex items-center gap-2">
              {acct.alertLevel === 'urgent' && <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />}
              {acct.alertLevel === 'watch' && <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />}
              {!acct.alertLevel && <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />}
              <span className="font-medium">{acct.name}</span>
            </div>
            <span className="text-[10px] text-neutral-600">Day {acct.currentDay}</span>
          </button>
        ))}
      </nav>

      {/* CSM Profile */}
      <div className="px-5 pb-6 pt-4 border-t border-neutral-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neutral-700 flex items-center justify-center text-xs font-bold text-neutral-300">
            JM
          </div>
          <div>
            <div className="text-sm text-white font-semibold">{csmProfile.name}</div>
            <div className="text-[10px] text-neutral-500">CSM · Decagon</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
