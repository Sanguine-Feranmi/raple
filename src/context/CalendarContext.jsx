import { createContext, useContext, useState } from 'react'
import { initialEvents, initialLabels } from '../data/calendarData'

const CalendarContext = createContext()

export function CalendarProvider({ children }) {
  const [view, setView]                     = useState('month')
  const [currentDate, setCurrentDate]       = useState(new Date(2021, 10, 10))
  const [events, setEvents]                 = useState(initialEvents)
  const [labels, setLabels]                 = useState(initialLabels)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showLabelModal, setShowLabelModal]   = useState(false)
  const [selectedEvent, setSelectedEvent]   = useState(null)
  const [advancedMode, setAdvancedMode]     = useState(false)

  const navigate = (dir) => {
    setCurrentDate(prev => {
      const d = new Date(prev)
      if (view === 'year')  d.setFullYear(d.getFullYear() + dir)
      else if (view === 'week') d.setDate(d.getDate() + dir * 7)
      else if (view === 'today') d.setDate(d.getDate() + dir)
      else d.setMonth(d.getMonth() + dir)
      return d
    })
  }

  return (
    <CalendarContext.Provider value={{
      view, setView, currentDate, setCurrentDate,
      events, setEvents, labels, setLabels,
      showCreateModal, setShowCreateModal,
      showLabelModal, setShowLabelModal,
      selectedEvent, setSelectedEvent,
      advancedMode, setAdvancedMode,
      goNext: () => navigate(1),
      goPrev: () => navigate(-1),
    }}>
      {children}
    </CalendarContext.Provider>
  )
}

export const useCalendar = () => useContext(CalendarContext)
