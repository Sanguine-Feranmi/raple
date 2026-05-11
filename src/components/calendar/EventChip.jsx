import { useCalendar } from '../../context/CalendarContext'

export default function EventChip({ event }) {
  const { setSelectedEvent } = useCalendar()
  return (
    <div
      onClick={(e) => { e.stopPropagation(); setSelectedEvent(event) }}
      className="rounded px-1.5 py-0.5 text-[11px] font-medium text-white truncate cursor-pointer hover:opacity-90 transition-opacity"
      style={{ backgroundColor: event.color }}
    >
      {event.title}
    </div>
  )
}
