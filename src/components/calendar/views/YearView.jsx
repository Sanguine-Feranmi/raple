import { useCalendar } from '../../../context/CalendarContext'
import { generateMonthDays } from '../../../utils/calendarUtils'

const MONTHS   = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAY_HDRS = ['Mo','Tu','We','Th','Fr','Sa','Su']

function MiniMonthGrid({ year, monthIndex, currentDate, setCurrentDate, setView }) {
  const days = generateMonthDays(year, monthIndex)

  return (
    <div className="p-3">
      <p className="text-sm font-semibold text-gray-800 text-center mb-2">{MONTHS[monthIndex]}</p>
      <div className="grid grid-cols-7 gap-0">
        {DAY_HDRS.map(d => (
          <div key={d} className="text-[10px] text-gray-400 text-center font-semibold pb-1">{d}</div>
        ))}
        {days.map((cell, i) => (
          <div key={i} className="flex items-center justify-center py-0.5">
            {cell.isToday ? (
              <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center mx-auto text-[10px] font-semibold">
                {cell.day}
              </span>
            ) : (
              <button
                onClick={() => { setCurrentDate(new Date(year, monthIndex, cell.day)); setView('month') }}
                className={`text-xs text-center cursor-pointer hover:text-blue-500 w-5 h-5 flex items-center justify-center rounded-full
                  ${!cell.isCurrentMonth ? 'text-gray-300' : 'text-gray-700'}`}
              >
                {cell.day}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function YearView() {
  const { currentDate, setCurrentDate, setView } = useCalendar()
  const year = currentDate.getFullYear()

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
          <MiniMonthGrid
            year={year}
            monthIndex={i}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            setView={setView}
          />
        </div>
      ))}
    </div>
  )
}
