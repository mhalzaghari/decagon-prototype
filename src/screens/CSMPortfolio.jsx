import { useState } from 'react'
import { portfolioAccounts, csmProfile } from '../data/acmeCorp'
import CSMSidebar from './csm/CSMSidebar'
import AccountDrawer from './csm/AccountDrawer'
import Toast from '../components/ui/Toast'

const sorted = [...portfolioAccounts].sort((a, b) => {
  const order = { urgent: 0, watch: 1 }
  const aO = order[a.alertLevel] ?? 2
  const bO = order[b.alertLevel] ?? 2
  if (aO !== bO) return aO - bO
  return a.daysRemaining - b.daysRemaining
})

const healthColor = (s) => s >= 75 ? '#16A34A' : s >= 50 ? '#D97706' : '#DC2626'
const daysColor = (d) => d >= 14 ? '#16A34A' : d >= 7 ? '#D97706' : '#DC2626'

const statusBadge = (acct) => {
  if (acct.alertLevel === 'urgent') return { color: '#DC2626', bg: '#FEF2F2', label: 'Urgent' }
  if (acct.alertLevel === 'watch') return { color: '#D97706', bg: '#FFFBEB', label: 'Watch' }
  if (acct.healthScore >= 80) return { color: '#16A34A', bg: '#F0FDF4', label: 'Ahead' }
  return { color: '#16A34A', bg: '#F0FDF4', label: 'On Track' }
}

// Sparkline component — tiny inline SVG
function Sparkline({ data, color }) {
  if (!data || data.length < 2) return <span className="text-[#999]">—</span>
  const w = 56, h = 20, max = Math.max(...data), min = Math.min(...data)
  const range = max - min || 1
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(' ')
  return (
    <svg width={w} height={h} className="inline-block">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const needsAttention = portfolioAccounts.filter(a => a.alertLevel === 'urgent' || a.alertLevel === 'watch').length
const decisionThisWeek = portfolioAccounts.filter(a => a.daysRemaining <= 7).length
const onTrack = portfolioAccounts.filter(a => !a.alertLevel && a.healthScore >= 60).length

export default function CSMPortfolio() {
  const [drawerAccount, setDrawerAccount] = useState(null)
  const [bannerDismissed, setBannerDismissed] = useState(false)
  const [toast, setToast] = useState(null)

  const urgentAccounts = portfolioAccounts.filter(a => a.alertLevel === 'urgent' || a.alertLevel === 'watch')
  const openDrawer = (id) => setDrawerAccount(portfolioAccounts.find(a => a.id === id) || null)

  return (
    <div className="min-h-screen flex">
      <CSMSidebar onAccountClick={openDrawer} />

      <main className="ml-[240px] flex-1 min-h-screen bg-[#F7F7F7]">
        {/* Top bar */}
        <div className="bg-white border-b border-neutral-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#999]">
            <span className="inline-flex items-center gap-1 text-[#7C6FF7] font-medium"><span>✦</span> Trial Accelerator</span>
            <span>/</span><span>Portfolio</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-semibold text-[#0A0A0A]">{csmProfile.name}</div>
              <div className="text-[10px] text-[#999]">CSM · Decagon</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-500">JM</div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-8 py-6 space-y-5">
          {/* Alert banner */}
          {!bannerDismissed && urgentAccounts.length > 0 && (
            <div className="bg-[#FEF2F2] rounded-2xl border-l-4 border-[#DC2626] p-6 relative">
              <button onClick={() => setBannerDismissed(true)} className="absolute top-5 right-5 text-[#999] hover:text-[#0A0A0A] cursor-pointer transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
              <div className="text-sm font-bold text-[#DC2626] mb-4">{urgentAccounts.length} accounts need your attention today</div>
              <div className="space-y-3">
                {urgentAccounts.map(a => (
                  <div key={a.id} className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#0A0A0A]">{a.name}</div>
                      <div className="text-xs text-[#555] mt-0.5">{a.alertReason}</div>
                    </div>
                    <button onClick={() => openDrawer(a.id)} className="text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C] cursor-pointer transition-colors flex-shrink-0 mt-0.5">View account →</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary chips */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { n: portfolioAccounts.length, label: 'active trials', color: '#0A0A0A', bg: 'bg-white' },
              { n: needsAttention, label: 'need attention', color: '#DC2626', bg: 'bg-white' },
              { n: decisionThisWeek, label: 'decision this week', color: '#DC2626', bg: 'bg-[#FEF2F2]', urgent: true },
              { n: onTrack, label: 'on track', color: '#16A34A', bg: 'bg-white' },
            ].map((c, i) => (
              <div key={i} className={`${c.bg} rounded-2xl border shadow-sm px-5 py-4 cursor-pointer hover:shadow-md transition-shadow
                ${c.urgent ? 'border-[#DC2626]/30' : 'border-[#E5E5E5]'}`}>
                <div className="text-2xl font-[800] tracking-tight" style={{ color: c.color }}>{c.n}</div>
                <div className={`text-xs font-medium mt-0.5 ${c.urgent ? 'text-[#DC2626]' : 'text-[#999]'}`}>{c.label}</div>
                {c.urgent && <div className="text-[10px] text-[#DC2626]/70 mt-1">Umbrella Corp — 2 days left</div>}
              </div>
            ))}
          </div>

          {/* Account table */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F7F7F7] text-[10px] font-medium text-[#999] uppercase tracking-wider">
                  <th className="text-left px-5 py-3">Account</th>
                  <th className="text-center px-3 py-3">Health</th>
                  <th className="text-center px-2 py-3">Trend</th>
                  <th className="text-right px-3 py-3">Deflection</th>
                  <th className="text-right px-3 py-3">CSAT</th>
                  <th className="text-left px-3 py-3">Queue</th>
                  <th className="text-right px-3 py-3">Days Left</th>
                  <th className="text-left px-3 py-3">Last Activity</th>
                  <th className="text-left px-3 py-3">Top Gap</th>
                  <th className="text-left px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map(a => {
                  const st = statusBadge(a)
                  const deflDelta = a.deflectionCurrent - a.deflectionBaseline
                  const csatDown = a.csatBaseline != null && a.csatCurrent < a.csatBaseline
                  const queueOld = a.queueOldestDays != null && a.queueOldestDays > 3
                  const isStale = a.lastActivity && (a.lastActivity.includes('6 days') || a.lastActivity.includes('5 days'))
                  const rowDanger = queueOld
                  return (
                    <tr key={a.id} onClick={() => openDrawer(a.id)}
                      className={`border-t cursor-pointer transition-colors text-sm
                        ${rowDanger ? 'bg-[#FEF2F2]/40 hover:bg-[#FEF2F2]/70 border-neutral-100' : 'hover:bg-[#FAFAFA] border-neutral-100'}`}
                      style={a.alertLevel ? { borderLeft: `3px solid ${a.alertLevel === 'urgent' ? '#DC2626' : '#D97706'}` } : {}}
                    >
                      <td className="px-5 py-4">
                        <div className="text-[15px] font-bold text-[#0A0A0A]">{a.name}</div>
                        <div className="text-[11px] text-[#999] mt-0.5">{a.contact}</div>
                      </td>
                      <td className="text-center px-3 py-4">
                        <span className="text-xl font-[800]" style={{ color: healthColor(a.healthScore) }}>{a.healthScore}</span>
                      </td>
                      <td className="text-center px-2 py-4">
                        <Sparkline data={a.sparkline} color={healthColor(a.healthScore)} />
                      </td>
                      <td className="text-right px-3 py-4">
                        <span className="font-semibold text-[#0A0A0A]">{a.deflectionCurrent}%</span>
                        <span className="text-[10px] text-[#16A34A] ml-1">+{deflDelta}</span>
                      </td>
                      <td className="text-right px-3 py-4">
                        {a.csatCurrent != null
                          ? <span className={`font-semibold ${csatDown ? 'text-[#DC2626]' : 'text-[#0A0A0A]'}`}>{a.csatCurrent}</span>
                          : <span className="text-[#999]">—</span>}
                      </td>
                      <td className="px-3 py-4 text-xs">
                        {a.queuePending > 0
                          ? <>{a.queuePending} pending{queueOld && <span className="text-[#DC2626] font-bold ml-1">· {a.queueOldestDays}d old</span>}</>
                          : <span className="text-[#16A34A] font-medium">Clear</span>}
                      </td>
                      <td className="text-right px-3 py-4 font-bold" style={{ color: daysColor(a.daysRemaining) }}>{a.daysRemaining}</td>
                      <td className={`px-3 py-4 text-[11px] leading-snug max-w-[140px] ${isStale ? 'text-[#DC2626] font-semibold' : 'text-[#555]'}`}>{a.lastActivity}</td>
                      <td className="px-3 py-4 text-[10px] text-[#555] max-w-[130px] leading-snug">{a.topGap}</td>
                      <td className="px-3 py-4">
                        <span className="text-[10px] font-bold rounded-full px-2.5 py-1" style={{ color: st.color, backgroundColor: st.bg }}>{st.label}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {drawerAccount && (
        <AccountDrawer
          account={drawerAccount}
          onClose={() => setDrawerAccount(null)}
          onNudgeSent={(acct) => { setDrawerAccount(null); setToast(`Message sent to ${acct.contact}`) }}
        />
      )}
      {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}
