import { activityFeed, trialState } from '../../data/acmeCorp'

const dotColor = {
  insight: '#7C6FF7',
  metric:  '#16A34A',
  fix:     '#3B82F6',
  setup:   '#999999',
}

function groupEvents(events) {
  const today = trialState.currentDay
  const groups = []

  const todayEvents = events.filter(e => e.day === today)
  const yesterdayEvents = events.filter(e => e.day === today - 1 || e.day === today - 2)
  const olderEvents = events.filter(e => e.day < today - 2)

  if (todayEvents.length) groups.push({ label: 'Today', events: todayEvents })
  if (yesterdayEvents.length) groups.push({ label: 'Earlier this week', events: yesterdayEvents })
  if (olderEvents.length) groups.push({ label: 'This week', events: olderEvents })

  return groups
}

export default function ActivityFeed() {
  const groups = groupEvents(activityFeed)

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm p-6 flex flex-col">
      <h3 className="text-[15px] font-semibold text-[#0A0A0A] mb-5">Recent Activity</h3>

      <div className="flex-1 space-y-5">
        {groups.map((group) => (
          <div key={group.label}>
            <div className="text-[10px] font-medium text-[#999999] uppercase tracking-wider mb-2">{group.label}</div>
            <div className="space-y-0">
              {group.events.map((event, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 py-2 cursor-pointer hover:bg-neutral-50 -mx-2 px-2 rounded-lg transition-colors
                    ${event.milestone ? 'bg-[#F0FDF4]/60 ring-1 ring-[#16A34A]/10' : ''}`}
                >
                  <div className="flex flex-col items-center mt-1.5">
                    <span
                      className={`rounded-full flex-shrink-0 ${event.milestone ? 'w-2.5 h-2.5' : 'w-2 h-2'}`}
                      style={{ backgroundColor: event.milestone ? '#16A34A' : dotColor[event.type] }}
                    />
                    {i < group.events.length - 1 && (
                      <div className="w-px h-6 bg-neutral-200 mt-1" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm leading-snug ${event.milestone ? 'font-semibold text-[#16A34A]' : 'text-[#0A0A0A]'}`}>
                      {event.text}
                    </p>
                    {event.channel && (
                      <span className="text-[10px] text-[#555] mt-0.5 inline-block">{event.channel}</span>
                    )}
                  </div>
                  <span className="text-[10px] text-[#999999] flex-shrink-0 mt-0.5">Day {event.day}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
