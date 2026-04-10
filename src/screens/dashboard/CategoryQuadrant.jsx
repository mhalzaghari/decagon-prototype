import { useState } from 'react'
import { categoryPerformance } from '../../data/acmeCorp'

const statusColor = { green: '#16A34A', amber: '#D97706', red: '#DC2626' }

export default function CategoryQuadrant({ selectedCategory, onSelectCategory }) {
  const [hoveredCat, setHoveredCat] = useState(null)

  // Scale: deflection 0-100 → x%, csat 1-5 → y%
  const scaleX = (d) => (d / 100) * 100
  const scaleY = (c) => ((c - 1) / 4) * 100 // 1→0%, 5→100%

  const midDeflection = 50
  const midCSAT = 4.0

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6">
      <h3 className="text-[15px] font-semibold text-[#0A0A0A] mb-5">Category Performance</h3>
      <div className="relative w-full" style={{ paddingBottom: '60%' }}>
        <div className="absolute inset-0">
          {/* Grid quadrants */}
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="bg-[#FFFBEB]/40 border-r border-b border-neutral-100 relative">
              <span className="absolute top-2 left-2 text-[10px] text-[#D97706] font-medium">Grow deflection</span>
            </div>
            <div className="bg-[#F0FDF4]/40 border-b border-neutral-100 relative">
              <span className="absolute top-2 right-2 text-[10px] text-[#16A34A] font-medium">Performing well</span>
            </div>
            <div className="bg-[#FEF2F2]/50 border-r border-neutral-100 relative">
              <span className="absolute bottom-2 left-2 text-[10px] text-[#DC2626] font-medium">Top priority</span>
            </div>
            <div className="bg-[#FEF2F2]/30 relative">
              <span className="absolute bottom-2 right-2 text-[10px] text-[#DC2626] font-medium">Danger zone</span>
            </div>
          </div>

          {/* Axis labels */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-[#999999] font-medium">Deflection Rate →</div>
          <div className="absolute -left-5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] text-[#999999] font-medium">CSAT →</div>

          {/* Category circles */}
          {categoryPerformance.map((cat) => {
            const x = scaleX(cat.deflection)
            const y = 100 - scaleY(cat.csat) // flip Y axis
            const size = 12 + (cat.volume / 100) // scale by volume
            const isHovered = hoveredCat === cat.name
            const isSelected = selectedCategory === cat.name

            return (
              <div
                key={cat.name}
                className="absolute cursor-pointer transition-all duration-200"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: isHovered || isSelected ? 20 : 10,
                }}
                onMouseEnter={() => setHoveredCat(cat.name)}
                onMouseLeave={() => setHoveredCat(null)}
                onClick={() => onSelectCategory(cat.name === selectedCategory ? null : cat.name)}
              >
                <div
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: Math.min(size, 48),
                    height: Math.min(size, 48),
                    backgroundColor: statusColor[cat.status],
                    opacity: isHovered || isSelected ? 1 : 0.7,
                    boxShadow: isSelected ? `0 0 0 3px ${statusColor[cat.status]}40` : 'none',
                  }}
                />
                {/* Always show label */}
                <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-[#555555]">
                  {cat.name}
                </div>
                {/* Tooltip on hover */}
                {isHovered && (
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-white border border-[#E5E5E5] rounded-xl shadow-lg px-4 py-3 text-xs whitespace-nowrap z-30">
                    <div className="font-semibold text-[#0A0A0A] mb-1">{cat.name}</div>
                    <div className="text-[#555555]">Deflection: <span className="font-semibold">{cat.deflection}%</span></div>
                    <div className="text-[#555555]">CSAT: <span className="font-semibold">{cat.csat}</span></div>
                    <div className="text-[#555555]">Volume: <span className="font-semibold">{cat.volume}</span></div>
                    {cat.insight && <div className="text-[#7C6FF7] font-medium mt-1">{cat.insight}</div>}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
