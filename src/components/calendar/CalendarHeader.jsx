import { useState, useRef, useEffect } from 'react'
import { Share2, Plus, ChevronRight, PanelRight } from 'lucide-react'
import { useCalendar } from '../../context/CalendarContext'

export default function CalendarHeader({ onToggleSidebar }) {
  const { setShowCreateModal, setShowLabelModal } = useCalendar()
  const [dropOpen, setDropOpen] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setDropOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const openEvent = () => { setDropOpen(false); setShowCreateModal(true) }
  const openLabel = () => { setDropOpen(false); setShowLabelModal(true) }

  return (
    <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
      {/* Left: title + breadcrumb */}
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Calendar</h1>
        <nav className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
          <span>Home</span>
          <ChevronRight size={12} />
          <span>App</span>
          <ChevronRight size={12} />
          <span className="text-gray-600">Calendar</span>
        </nav>
      </div>

      {/* Right: action buttons */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Share — hidden on mobile */}
        <button className="hidden sm:flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
          <Share2 size={15} /> Share Calendar
        </button>

        {/* Sidebar toggle — visible on mobile only */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <PanelRight size={16} />
        </button>

        {/* Create Now dropdown */}
        <div className="relative" ref={ref}>
          <button
            onClick={() => setDropOpen(p => !p)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={15} /> Create Now
          </button>

          {dropOpen && (
            <div className="absolute top-full right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 py-1 w-36 z-50">
              <button onClick={openEvent} className="w-full px-4 py-2.5 text-sm text-left bg-blue-500 text-white cursor-pointer">Events</button>
              <button onClick={openEvent} className="w-full px-4 py-2.5 text-sm text-left text-gray-700 hover:bg-gray-50 cursor-pointer">Task</button>
              <button onClick={openLabel} className="w-full px-4 py-2.5 text-sm text-left text-gray-700 hover:bg-gray-50 cursor-pointer">Label</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
