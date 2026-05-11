import { useState } from 'react'
import { CalendarProvider, useCalendar } from '../context/CalendarContext'
import CalendarHeader from '../components/calendar/CalendarHeader'
import CalendarToolbar from '../components/calendar/CalendarToolbar'
import CalendarSidebar from '../components/calendar/CalendarSidebar'
import YearView from '../components/calendar/views/YearView'
import MonthView from '../components/calendar/views/MonthView'
import WeekView from '../components/calendar/views/WeekView'
import TodayView from '../components/calendar/views/TodayView'
import CreateEventModal from '../components/calendar/modals/CreateEventModal'
import CreateLabelModal from '../components/calendar/modals/CreateLabelModal'

function CalendarInner() {
  const { view, showCreateModal, showLabelModal } = useCalendar()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex gap-4 relative">
      {/* Main */}
      <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden min-w-0">
        <CalendarHeader onToggleSidebar={() => setSidebarOpen(p => !p)} />
        <div className="p-5">
          <CalendarToolbar />
          {view === 'year'  && <YearView />}
          {view === 'month' && <MonthView />}
          {view === 'week'  && <WeekView />}
          {view === 'today' && <TodayView />}
        </div>
      </div>

      {/* Sidebar — hidden on mobile, toggled via header button */}
      <div className={`w-72 flex-shrink-0 hidden lg:block ${sidebarOpen ? '!block' : ''}`}>
        <CalendarSidebar />
      </div>

      {/* Modals */}
      {showCreateModal && <CreateEventModal />}
      {showLabelModal  && <CreateLabelModal />}
    </div>
  )
}

export default function CalendarPage() {
  return (
    <CalendarProvider>
      <CalendarInner />
    </CalendarProvider>
  )
}
