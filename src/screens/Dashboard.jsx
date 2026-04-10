import { useState } from 'react'
import Sidebar from '../components/layout/Sidebar'
import TopBar from './dashboard/TopBar'
import KPIRow from './dashboard/KPIRow'
import DeflectionChart from './dashboard/DeflectionChart'
import CategoryQuadrant from './dashboard/CategoryQuadrant'
import CategoryTable from './dashboard/CategoryTable'
import ActionQueuePreview from './dashboard/ActionQueuePreview'
import ActivityFeed from './dashboard/ActivityFeed'
import Toast from '../components/ui/Toast'
import { liveFindings } from '../data/acmeCorp'

export default function Dashboard() {
  const [approvedIds, setApprovedIds] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [toast, setToast] = useState(null)

  const pendingCount = liveFindings.length - approvedIds.length
  const totalTicketsAffected = liveFindings
    .filter(f => !approvedIds.includes(f.id))
    .reduce((sum, f) => sum + f.ticketsAffected, 0)

  const handleApprove = (id) => {
    if (!approvedIds.includes(id)) {
      setApprovedIds(prev => [...prev, id])
      setToast('Approved — will be applied when ready')
    }
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar actionQueueBadge={pendingCount} />

      <main className="ml-[240px] flex-1 min-h-screen bg-[#F7F7F7]">
        <TopBar />

        {/* Sticky nudge */}
        {pendingCount > 0 && (
          <div
            onClick={() => { window.location.href = '/actions' }}
            className="bg-[#F0EFFE] border-b border-[#D8D4F7] px-8 py-3 flex items-center justify-between cursor-pointer hover:bg-[#E8E4FD] transition-colors"
          >
            <div className="flex items-center gap-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-[#7C6FF7] animate-pulse" />
              <span className="text-[#0A0A0A]">
                <span className="font-semibold">{pendingCount} actions pending</span> in your queue.
                Approving them today keeps you on track.
              </span>
            </div>
            <span className="text-xs font-semibold text-[#7C6FF7]">Review now →</span>
          </div>
        )}

        <div className="max-w-[1100px] mx-auto px-8 py-6 space-y-6">
          {/* KPI Row */}
          <KPIRow pendingCount={pendingCount} totalTicketsAffected={totalTicketsAffected} />

          {/* Deflection Chart */}
          <DeflectionChart />

          {/* Category Performance: Quadrant + Table */}
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-2">
              <CategoryQuadrant selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
            </div>
            <div className="col-span-3">
              <CategoryTable selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
            </div>
          </div>

          {/* Bottom Row: Action Queue Preview + Activity Feed */}
          <div className="grid grid-cols-2 gap-4">
            <ActionQueuePreview approvedIds={approvedIds} onApprove={handleApprove} />
            <ActivityFeed />
          </div>
        </div>

        {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
      </main>
    </div>
  )
}
