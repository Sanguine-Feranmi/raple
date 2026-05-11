import { useCalendar } from '../../../context/CalendarContext'

const HOURS  = Array.from({ length: 23 }, (_, i) => i + 1) // 1–23
const CELL_H = 56
const DAY_NAMES = ['SUN','MON','TUE','WED','THU','FRI','SAT']

function formatHour(h) {
  if (h < 12)  return `${h} AM`
  if (h === 12) return '12 PM'
  return `${h - 12} PM`
}

function toDateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function TodayView() {
  const { currentDate, events } = useCalendar()

  const dateStr   = toDateStr(currentDate)
  const dayEvents = events.filter(e => e.date === dateStr && e.startHour != null)
  const dayName   = DAY_NAMES[currentDate.getDay()]

  return (
    <div className="overflow-auto max-h-[600px]">
      {/* Day header */}
      <div className="flex items-center gap-3 mb-4 pl-16">
        <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold text-sm">
          {currentDate.getDate()}
        </div>
        <span className="text-sm text-gray-500 uppercase">{dayName}</span>
      </div>

      {/* Grid */}
      <div className="flex">
        {/* Time column */}
        <div className="w-16 flex-shrink-0 border-r border-gray-100">
          {HOURS.map(h => (
            <div key={h} className="h-14 flex items-start pt-1 pr-2 border-b border-gray-50">
              <span className="text-xs text-gray-400 text-right w-full">{formatHour(h)}</span>
            </div>
          ))}
        </div>

        {/* Single day column */}
        <div className="flex-1 relative" style={{ height: `${HOURS.length * CELL_H}px` }}>
          {HOURS.map((h, i) => (
            <div
              key={h}
              className="absolute w-full border-b border-gray-100"
              style={{ top: `${i * CELL_H}px`, height: `${CELL_H}px` }}
            />
          ))}
          {dayEvents.map(e => (
            <div
              key={e.id}
              className="absolute left-2 right-2 rounded-lg px-3 py-2 text-white text-sm font-medium cursor-pointer hover:opacity-90"
              style={{
                backgroundColor: e.color,
                top: `${(e.startHour - 1) * CELL_H}px`,
                height: `${(e.endHour - e.startHour) * CELL_H - 4}px`,
              }}
            >
              {e.title}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
