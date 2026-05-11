import { useEffect, useRef } from 'react'
import { X, Edit2, MoreHorizontal, User, Clock, ExternalLink } from 'lucide-react'
import { useCalendar } from '../../context/CalendarContext'

const ATTENDEES = [
  'https://i.pravatar.cc/40?img=1',
  'https://i.pravatar.cc/40?img=2',
  'https://i.pravatar.cc/40?img=3',
  'https://i.pravatar.cc/40?img=4',
]

export default function EventPopover({ onClose }) {
  const { selectedEvent, setSelectedEvent, labels } = useCalendar()
  const ref = useRef()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setSelectedEvent(null) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [setSelectedEvent])

  if (!selectedEvent) return null

  const label = labels.find(l => l.id === selectedEvent.labelId)

  return (
    <div
      ref={ref}
      className="absolute z-50 bg-white rounded-xl shadow-xl border border-gray-100 p-4 w-72 left-0 top-8"
    >
      {/* Top actions */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <Edit2 size={14} className="text-gray-500" />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <MoreHorizontal size={14} className="text-gray-500" />
          </button>
        </div>
        <button
          onClick={() => setSelectedEvent(null)}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={14} className="text-gray-500" />
        </button>
      </div>

      {/* Label badge */}
      {label && (
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: label.color }} />
          <span className="text-xs font-semibold" style={{ color: label.color }}>{label.name}</span>
        </div>
      )}

      {/* Title */}
      <p className="text-sm font-semibold text-gray-900 mb-3 leading-snug">{selectedEvent.title}</p>

      {/* Meta rows */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <User size={13} className="text-gray-400 flex-shrink-0" />
          Kevin Gilbert
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock size={13} className="text-gray-400 flex-shrink-0" />
          {selectedEvent.date}{selectedEvent.startHour != null ? `, ${selectedEvent.startHour}:00 – ${selectedEvent.endHour}:00` : ''}
        </div>
        <div className="flex items-center gap-2 text-xs text-blue-500">
          <ExternalLink size={13} className="flex-shrink-0" />
          https://dribbble.com/designerzafor
        </div>
      </div>

      {/* Attendee avatars */}
      <div className="flex items-center mt-3">
        {ATTENDEES.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="attendee"
            className={`w-7 h-7 rounded-full border-2 border-white object-cover ${i > 0 ? '-ml-2' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
