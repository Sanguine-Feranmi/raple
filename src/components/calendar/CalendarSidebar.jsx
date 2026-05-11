import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, MoreHorizontal, Edit2, Trash2 } from 'lucide-react'
import { useCalendar } from '../../context/CalendarContext'
import { generateMonthDays } from '../../utils/calendarUtils'

const DAY_HDRS = ['Mo','Tu','We','Th','Fr','Sa','Su']

function MiniCalendarCard() {
  const { currentDate, setCurrentDate } = useCalendar()
  const [mini, setMini] = useState(new Date(currentDate))

  const year  = mini.getFullYear()
  const month = mini.getMonth()
  const days  = generateMonthDays(year, month)

  const monthLabel = mini.toLocaleString('default', { month: 'short' }) + ' ' + year

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => setMini(p => { const d = new Date(p); d.setMonth(d.getMonth() - 1); return d })}
          className="text-gray-400 hover:text-blue-500 p-1 cursor-pointer transition-colors">
          <ChevronLeft size={16} />
        </button>
        <span className="text-sm font-semibold text-gray-800">{monthLabel}</span>
        <button onClick={() => setMini(p => { const d = new Date(p); d.setMonth(d.getMonth() + 1); return d })}
          className="text-gray-400 hover:text-blue-500 p-1 cursor-pointer transition-colors">
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 mb-1">
        {DAY_HDRS.map(d => (
          <div key={d} className="text-[10px] text-gray-400 text-center font-medium">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-0.5">
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => d.isCurrentMonth && setCurrentDate(new Date(year, month, d.day))}
            className={`text-xs h-7 w-7 flex items-center justify-center rounded-full mx-auto transition-colors
              ${d.isToday ? 'bg-blue-500 text-white font-semibold' : ''}
              ${!d.isCurrentMonth ? 'text-gray-300 cursor-default' : !d.isToday ? 'text-gray-600 hover:bg-blue-50 hover:text-blue-500 cursor-pointer' : ''}`}
          >
            {d.day}
          </button>
        ))}
      </div>
    </div>
  )
}

function LabelRow({ label, onDelete }) {
  const [open, setOpen] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div
      className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
      style={{ backgroundColor: label.bg }}
    >
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: label.color }} />
        <span className="text-sm font-medium" style={{ color: label.color }}>{label.name}</span>
      </div>
      <div className="relative" ref={ref}>
        <button
          onClick={(e) => { e.stopPropagation(); setOpen(p => !p) }}
          className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <MoreHorizontal size={14} style={{ color: label.color }} />
        </button>
        {open && (
          <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 py-1 w-28 z-50">
            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
              <Edit2 size={13} /> Edit
            </button>
            <button
              onClick={() => { onDelete(label.id); setOpen(false) }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 cursor-pointer"
            >
              <Trash2 size={13} /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function CalendarSidebar() {
  const { labels, setLabels } = useCalendar()

  const deleteLabel = (id) => setLabels(p => p.filter(l => l.id !== id))

  return (
    <div className="space-y-4">
      {/* Mini Calendar */}
      <MiniCalendarCard />

      {/* Types */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Types</h3>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="accent-blue-500 w-4 h-4" />
            <span className="text-sm text-gray-700">Task</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="accent-blue-500 w-4 h-4" />
            <span className="text-sm text-gray-700">Events</span>
          </label>
        </div>
      </div>

      {/* Labels */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Label</h3>
        <div className="space-y-1">
          {labels.map(label => (
            <LabelRow key={label.id} label={label} onDelete={deleteLabel} />
          ))}
        </div>
      </div>
    </div>
  )
}
