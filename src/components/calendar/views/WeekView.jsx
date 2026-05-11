import { useCalendar } from '../../../context/CalendarContext'
import EventChip from '../EventChip'

const HOURS = Array.from({ length: 23 }, (_, i) => i + 1) // 1–23
const DAYS  = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const CELL_H = 56

function formatHour(h) {
  if (h === 0 || h === 24) return '12 AM'
  if (h < 12) return `${h} AM`
  if (h === 12) return '12 PM'
  return `${h - 12} PM`
}

function toDateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function WeekColumn({ dayEvents }) {
  return (
    <div className="relative" style={{ height: `${HOURS.length * CELL_H}px` }}>
      {HOURS.map(h => (
        <div
          key={h}
          className="absolute w-full border-t border-gray-100"
          style={{ top: `${(h - 1) * CELL_H}px` }}
        />
      ))}
      {dayEvents.map(e => (
        <div
          key={e.id}
          className="absolute left-0.5 right-0.5 rounded-lg px-2 py-1 text-white text-xs font-medium cursor-pointer hover:opacity-90 overflow-hidden"
          style={{
            backgroundColor: e.color,
            top: `${(e.startHour - 1) * CELL_H}px`,
            height: `${(e.endHour - e.startHour) * CELL_H - 2}px`,
          }}
        >
          {e.title}
        </div>
      ))}
    </div>
  )
}

export default function WeekView() {
  const { currentDate, events } = useCalendar()

  const weekStart = new Date(currentDate)
  weekStart.setDate(currentDate.getDate() - currentDate.getDay())

  const today = new Date()

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart)
    d.setDate(weekStart.getDate() + i)
    return {
      date: toDateStr(d),
      dayName: DAYS[i],
      dayNumber: d.getDate(),
      isToday: d.toDateString() === today.toDateString(),
    }
  })

  const getEventsForDay = (dateStr) =>
    events.filter(e => e.date === dateStr && e.startHour != null)

  return (
    <div className="overflow-auto max-h-[600px]">
      {/* Day header row */}
      <div className="flex border-b border-gray-100 sticky top-0 bg-white z-10">
        <div className="w-16 flex-shrink-0" />
        <div className="flex-1 grid grid-cols-7">
          {weekDays.map(day => (
            <div key={day.date} className="text-center py-3 border-l border-gray-100 first:border-l-0">
              <span className="text-xs text-gray-400 block">{day.dayName}</span>
              <span className={`text-sm font-semibold mt-0.5 w-8 h-8 rounded-full flex items-center justify-center mx-auto
                ${day.isToday ? 'bg-blue-500 text-white' : 'text-gray-800'}`}>
                {day.dayNumber}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Time grid */}
      <div className="flex">
        {/* Time column */}
        <div className="w-16 flex-shrink-0">
          {HOURS.map(h => (
            <div key={h} className="flex items-start pt-1 pr-2" style={{ height: CELL_H }}>
              <span className="text-xs text-gray-400 w-full text-right">{formatHour(h)}</span>
            </div>
          ))}
        </div>

        {/* Day columns */}
        <div className="flex-1 grid grid-cols-7 divide-x divide-gray-100">
          {weekDays.map(day => (
            <WeekColumn key={day.date} dayEvents={getEventsForDay(day.date)} />
          ))}
        </div>
      </div>
    </div>
  )
}
