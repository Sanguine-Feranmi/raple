import { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';
import PeriodDropdown   from './ui/PeriodDropdown';

const PERIODS = ['Today', 'This Week', 'This Month', 'This Year'];

const COUNTRIES = [
  { id: 'usa', d: 'M 80 95 L 95 88 L 115 85 L 130 88 L 140 95 L 145 108 L 140 120 L 125 128 L 108 130 L 90 125 L 78 115 Z', highlight: true },
  { id: 'can', d: 'M 75 60 L 145 55 L 148 85 L 130 88 L 115 85 L 95 88 L 80 95 L 72 80 Z', highlight: false },
  { id: 'mex', d: 'M 90 130 L 108 130 L 115 140 L 110 150 L 100 148 L 88 140 Z', highlight: false },
  { id: 'sam', d: 'M 115 155 L 140 150 L 155 165 L 158 190 L 148 215 L 130 225 L 115 215 L 108 195 L 110 170 Z', highlight: false },
  { id: 'eur', d: 'M 220 65 L 255 60 L 268 68 L 265 82 L 250 88 L 232 85 L 218 78 Z', highlight: false },
  { id: 'afr', d: 'M 225 95 L 258 90 L 272 105 L 270 140 L 258 162 L 240 168 L 222 158 L 215 135 L 218 110 Z', highlight: false },
  { id: 'rus', d: 'M 268 40 L 380 35 L 395 50 L 385 65 L 340 70 L 290 68 L 265 58 Z', highlight: true },
  { id: 'chn', d: 'M 330 58 L 385 55 L 395 68 L 388 85 L 360 90 L 332 85 L 325 72 Z', highlight: true },
  { id: 'ind', d: 'M 305 95 L 325 92 L 330 110 L 320 128 L 308 125 L 300 110 Z', highlight: false },
  { id: 'aus', d: 'M 368 155 L 408 148 L 420 165 L 415 188 L 395 195 L 370 188 L 360 172 Z', highlight: false },
];

export default function UserLocation() {
  const { locations }   = useDashboard();
  const { darkMode }    = useSettings();
  const [period, setPeriod] = useState('This Month');

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-4">
        <p className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>User Location</p>
        <PeriodDropdown options={PERIODS} value={period} onChange={setPeriod} darkMode={darkMode} />
      </div>
      <div className={`w-full overflow-hidden rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-[#F8F9FC]'}`}>
        <svg viewBox="0 0 480 230" className="w-full h-auto">
          {COUNTRIES.map(({ id, d, highlight }) => (
            <path key={id} d={d} fill={highlight ? '#3B82F6' : (darkMode ? '#475569' : '#E5E7EB')} stroke={darkMode ? '#1E293B' : '#fff'} strokeWidth="1" />
          ))}
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-4">
        {locations.map(({ flag, name, pct, users }) => (
          <div key={name} className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="text-base">{flag}</span>
              <span className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>{name}</span>
            </div>
            <p className="text-xs font-semibold text-blue-500">{pct}</p>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{users} Users</p>
          </div>
        ))}
      </div>
    </div>
  );
}
