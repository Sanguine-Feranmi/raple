import { Plus } from 'lucide-react'
import { useCalendar } from '../../../context/CalendarContext'
import { generateMonthDays } from '../../../utils/calendarUtils'
import EventChip from '../EventChip'
import EventPopover from '../EventPopover'

const DAY_HDRS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

function MonthCell({ day, events }) {
  const { selectedEvent, setShowCreateModal } = useCalendar()
  const visibleEvents = events.slice(0, 2)
  const hiddenCount   = events.length - 2
  const hasPopover    = selectedEvent && events.some(e => e.id === selectedEvent.id)

  return (
    <div className="group border-r border-b border-gray-100 min-h-[90px] p-1 relative hover:bg-gray-50 transition-colors cursor-pointer">
      <span className={`text-sm w-7 h-7 flex items-center justify-center rounded-full
        ${day.isToday ? 'bg-blue-500 text-white font-semibold' : !day.isCurrentMonth ? 'text-gray-300' : 'text-gray-600 hover:text-blue-500'}`}>
        {day.day}
      </span>

      <div className="mt-1 space-y-0.5">
        {visibleEvents.map(e => <EventChip key={e.id} event={e} />)}
        {hiddenCount > 0 && (
          <span className="text-[10px] text-gray-500 pl-1">{hiddenCount}+ More</span>
        )}
      </div>

      {day.isCurrentMonth && (
        <button
          onClick={(e) => { e.stopPropagation(); setShowCreateModal(true) }}
          className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center transition-opacity cursor-pointer"
        >
          <Plus size={12} />
        </button>
      )}

      {hasPopover && <EventPopover />}
    </div>
  )
}

export default function MonthView() {
  const { currentDate, events } = useCalendar()

  const year  = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const days  = generateMonthDays(year, month)

  const getEventsForDay = (dateStr) => events.filter(e => e.date === dateStr)

  return (
    <div>
      <div className="grid grid-cols-7 mb-1">
        {DAY_HDRS.map(d => (
          <div key={d} className="text-xs font-semibold text-gray-400 text-center py-2">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 border-l border-t border-gray-100">
        {days.map((day, i) => (
          <MonthCell key={i} day={day} events={getEventsForDay(day.date)} />
        ))}
      </div>
    </div>
  )
}
