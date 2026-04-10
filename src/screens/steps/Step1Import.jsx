import { useState, useEffect, useRef } from 'react'
import { importStats } from '../../data/acmeCorp'

const platforms = [
  { id: 'zendesk', name: 'Zendesk', color: '#03363D', letter: 'Z' },
  { id: 'intercom', name: 'Intercom', color: '#286EFA', letter: 'I' },
  { id: 'freshdesk', name: 'Freshdesk', color: '#2C9C6A', letter: 'F' },
]

export default function Step1Import({ onNext }) {
  const [selected, setSelected] = useState(null) // null = picker, string = chosen platform
  const [phase, setPhase] = useState('pick') // pick | connecting | importing | complete
  const [checkmarks, setCheckmarks] = useState([])
  const [ticketCount, setTicketCount] = useState(0)
  const [progress, setProgress] = useState(0)
  const countRef = useRef(null)

  const startImport = (platformId) => {
    setSelected(platformId)
    setPhase('connecting')

    const t1 = setTimeout(() => setCheckmarks(['auth']), 600)
    const t2 = setTimeout(() => {
      setPhase('importing')
      setCheckmarks(prev => [...prev, 'importing'])
    }, 1200)

    const t3 = setTimeout(() => {
      const duration = 1800
      const steps = 60
      const increment = importStats.totalTickets / steps
      let current = 0
      countRef.current = setInterval(() => {
        current += increment
        if (current >= importStats.totalTickets) {
          current = importStats.totalTickets
          clearInterval(countRef.current)
        }
        setTicketCount(Math.floor(current))
        setProgress(Math.min((current / importStats.totalTickets) * 100, 100))
      }, duration / steps)
    }, 1400)

    const t4 = setTimeout(() => {
      setPhase('complete')
      setCheckmarks(['auth', 'imported', 'categorized'])
      setTicketCount(importStats.totalTickets)
      setProgress(100)
      if (countRef.current) clearInterval(countRef.current)
    }, 3500)

    // Stash for cleanup
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4)
      if (countRef.current) clearInterval(countRef.current)
    }
  }

  // Cleanup on unmount
  const cleanupRef = useRef(null)
  useEffect(() => () => { if (cleanupRef.current) cleanupRef.current() }, [])

  const handleSelect = (platformId) => {
    cleanupRef.current = startImport(platformId)
  }

  const platform = platforms.find(p => p.id === selected)

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-2xl font-[800] tracking-[-0.02em] text-[#0A0A0A] mb-2">
        {phase === 'pick' ? 'Connect your support platform' : 'Setting up your trial'}
      </h1>
      <p className="text-sm text-[#555555] mb-8 max-w-xl">
        {phase === 'pick'
          ? "We'll import your historical tickets to understand your current support patterns before a single live conversation."
          : `Importing from ${platform?.name}...`
        }
      </p>

      {/* Platform picker */}
      {phase === 'pick' && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          {platforms.map(p => (
            <button
              key={p.id}
              onClick={() => handleSelect(p.id)}
              className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 flex flex-col items-center gap-3 hover:border-[#7C6FF7] hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: p.color }}>
                <span className="text-white font-bold text-xl">{p.letter}</span>
              </div>
              <span className="text-sm font-semibold text-[#0A0A0A] group-hover:text-[#7C6FF7] transition-colors">{p.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Import Card */}
      {phase !== 'pick' && (
      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-8 mb-6">
        {phase !== 'complete' ? (
          <div className="space-y-4">
            {/* Platform header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: platform?.color }}>
                <span className="text-white font-bold text-lg">{platform?.letter}</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0A0A0A]">
                  {phase === 'connecting' ? `Connecting to ${platform?.name}...` : `Importing from ${platform?.name}...`}
                </div>
                <div className="text-xs text-[#999999]">Fetching conversations from {importStats.dateRange}</div>
              </div>
              {phase === 'connecting' && (
                <div className="ml-auto w-5 h-5 border-2 border-[#7C6FF7] border-t-transparent rounded-full animate-spin" />
              )}
            </div>

            {/* Status items */}
            <div className="space-y-3">
              {checkmarks.includes('auth') && (
                <div className="flex items-center gap-2 text-sm animate-fade-in-up">
                  <span className="text-[#16A34A]">✓</span>
                  <span className="text-[#555555]">Authentication verified</span>
                </div>
              )}
              {checkmarks.includes('importing') && (
                <div className="animate-fade-in-up">
                  <div className="flex items-center gap-2 text-sm mb-3">
                    <span className="animate-pulse-dot text-[#7C6FF7]">⟳</span>
                    <span className="text-[#555555]">Importing tickets...</span>
                    <span className="ml-auto text-sm font-semibold text-[#0A0A0A] tabular-nums">
                      {ticketCount.toLocaleString()} tickets
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#7C6FF7] rounded-full transition-all duration-100 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Phase B - Complete */
          <div className="text-center animate-fade-in-up">
            <div className="w-16 h-16 bg-[#F0FDF4] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M6 14L11.5 19.5L22 8.5" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A] mb-4">Import complete</h3>
            <div className="space-y-2 text-sm text-left max-w-xs mx-auto">
              <div className="flex items-center gap-2"><span className="text-[#16A34A]">✓</span> Connected to {platform?.name}</div>
              <div className="flex items-center gap-2"><span className="text-[#16A34A]">✓</span> {importStats.totalTickets.toLocaleString()} tickets imported <span className="text-[#999999]">({importStats.dateRange})</span></div>
              <div className="flex items-center gap-2"><span className="text-[#16A34A]">✓</span> Categorization complete</div>
            </div>
          </div>
        )}
      </div>
      )}

      {/* Category pills — only show after import completes */}
      {phase === 'complete' && (
        <div className="mb-8 animate-fade-in-up">
          <div className="flex flex-wrap gap-2 justify-center">
            {importStats.categories.map((cat, i) => (
              <span
                key={cat.name}
                className="inline-flex items-center gap-1.5 bg-white border border-[#E5E5E5] text-sm font-medium rounded-full px-4 py-2 shadow-sm"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-[#0A0A0A]">{cat.name}</span>
                <span className="text-[#999999] font-normal">{cat.count}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      {phase === 'complete' && (
        <div className="flex justify-end animate-fade-in-up">
          <button
            onClick={onNext}
            className="bg-black text-white rounded-full px-8 py-3 font-semibold text-sm hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            See your baseline →
          </button>
        </div>
      )}
    </div>
  )
}
