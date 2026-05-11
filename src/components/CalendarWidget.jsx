import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS   = ['Mo','Tu','We','Th','Fr','Sa','Su'];
const ACTIVE_DAY = 10;

function getDaysInMonth(year, month) { return new Date(year, month + 1, 0).getDate(); }
function getFirstDayOfWeek(year, month) { return (new Date(year, month, 1).getDay() + 6) % 7; }

export default function CalendarWidget() {
  const [date, setDate] = useState({ year: new Date().getFullYear(), month: new Date().getMonth() });
  const { darkMode } = useSettings();

  const { year, month } = date;
  const daysInMonth = getDaysInMonth(year, month);
  const firstDow    = getFirstDayOfWeek(year, month);
  const daysInPrev  = getDaysInMonth(year, month === 0 ? 11 : month - 1);

  const prev = () => setDate(d => d.month === 0  ? { year: d.year - 1, month: 11 } : { ...d, month: d.month - 1 });
  const next = () => setDate(d => d.month === 11 ? { year: d.year + 1, month: 0  } : { ...d, month: d.month + 1 });

  const cells = [];
  for (let i = 0; i < firstDow; i++)
    cells.push({ day: daysInPrev - firstDow + 1 + i, cur: false, key: `prev-${i}` });
  for (let i = 1; i <= daysInMonth; i++)
    cells.push({ day: i, cur: true, key: `cur-${i}` });
  let nextDay = 1;
  while (cells.length % 7 !== 0)
    cells.push({ day: nextDay++, cur: false, key: `next-${nextDay}` });

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-4">
        <p className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>Calendar</p>
        <div className="flex items-center gap-2">
          <button onClick={prev} className={`p-1 rounded-lg cursor-pointer transition-colors ${darkMode ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-gray-100 text-gray-500'}`}>
            <ChevronLeft size={16} />
          </button>
          <span className={`font-semibold text-sm w-20 text-center ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>{MONTHS[month]} {year}</span>
          <button onClick={next} className={`p-1 rounded-lg cursor-pointer transition-colors ${darkMode ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-gray-100 text-gray-500'}`}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map(d => (
          <div key={d} className={`text-xs text-center pb-1 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{d}</div>
        ))}
        {cells.map(({ day, cur, key }) => {
          const isActive = cur && day === ACTIVE_DAY;
          return (
            <div
              key={key}
              className={`text-sm text-center py-1 rounded-lg cursor-pointer transition-colors ${
                isActive          ? 'bg-blue-500 text-white font-semibold' :
                cur               ? darkMode ? 'text-slate-300 hover:bg-slate-700 hover:text-blue-400' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-500' :
                                    darkMode ? 'text-slate-600' : 'text-gray-300'
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
