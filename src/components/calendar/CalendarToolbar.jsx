import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCalendar } from '../../context/CalendarContext'

export default function CalendarToolbar() {
  const { view, setView, currentDate, goNext, goPrev } = useCalendar()

  const label = (() => {
    if (view === 'year') return String(currentDate.getFullYear())
    if (view === 'week') {
      const start = new Date(currentDate)
      start.setDate(currentDate.getDate() - currentDate.getDay())
      const end = new Date(start); end.setDate(start.getDate() + 6)
      return `${start.toLocaleString('default', { month: 'short' })} ${start.getDate()} – ${end.toLocaleString('default', { month: 'short' })} ${end.getDate()}, ${end.getFullYear()}`
    }
    if (view === 'today') return currentDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    return currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })
  })()

  return (
    <div className="flex items-center justify-between mb-5">
      {/* Prev / Next arrows */}
      <div className="flex items-center gap-2">
        <button onClick={goPrev} className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-100 transition-colors cursor-pointer">
          <ChevronLeft size={16} />
        </button>
        <button onClick={goNext} className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-100 transition-colors cursor-pointer">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Current date label */}
      <span className="text-base font-semibold text-gray-800">{label}</span>

      {/* View dropdown */}
      <select
        value={view}
        onChange={e => setView(e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-600 focus:outline-none focus:border-blue-400 cursor-pointer bg-white"
      >
        <option value="year">Year</option>
        <option value="month">Month</option>
        <option value="week">Week</option>
        <option value="today">Today</option>
      </select>
    </div>
  )
}
