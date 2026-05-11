import { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';
import PeriodDropdown   from './ui/PeriodDropdown';

const PERIODS = ['Today', 'This Week', 'This Month', 'This Year'];

export default function BrowserOverview() {
  const { browsers }    = useDashboard();
  const { darkMode }    = useSettings();
  const [period, setPeriod] = useState('This Month');

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-2">
        <p className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>Browser Overview</p>
        <PeriodDropdown options={PERIODS} value={period} onChange={setPeriod} darkMode={darkMode} />
      </div>
      <div className="grid grid-cols-3 gap-4 mt-4">
        {browsers.map(({ name, pct, color, init }) => (
          <div key={name} className="flex flex-col items-center gap-1.5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ background: color }}>
              {init}
            </div>
            <p className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>{name}</p>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{pct}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
