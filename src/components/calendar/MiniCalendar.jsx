import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCalendar } from '../../context/CalendarContext'

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function MiniCalendar() {
  const { currentDate, setCurrentDate } = useCalendar()
  const [mini, setMini] = useState(new Date(currentDate))

  const year  = mini.getFullYear()
  const month = mini.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = Array(firstDay).fill(null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  )

  const navigate = (dir) => setMini(prev => {
    const d = new Date(prev)
    d.setMonth(d.getMonth() + dir)
    return d
  })

  const today = new Date()
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear()
  const isSelected = (d) => d === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-800">
          {mini.toLocaleString('default', { month: 'long' })} {year}
        </span>
        <div className="flex gap-1">
          <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-blue-500 p-0.5 cursor-pointer"><ChevronLeft size={14} /></button>
          <button onClick={() => navigate(1)}  className="text-gray-400 hover:text-blue-500 p-0.5 cursor-pointer"><ChevronRight size={14} /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center">
        {DAYS.map(d => (
          <div key={d} className="text-[10px] font-semibold text-gray-400 pb-1">{d}</div>
        ))}
        {cells.map((d, i) => (
          <div key={i} className="flex items-center justify-center py-0.5">
            {d && (
              <button
                onClick={() => setCurrentDate(new Date(year, month, d))}
                className={`w-6 h-6 text-xs rounded-full flex items-center justify-center cursor-pointer transition-colors
                  ${isSelected(d) ? 'bg-blue-500 text-white' : isToday(d) ? 'border border-blue-400 text-blue-500' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-500'}`}
              >
                {d}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
