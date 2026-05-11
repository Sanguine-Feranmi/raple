import { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';
import PeriodDropdown   from './ui/PeriodDropdown';

const PERIODS = ['Today', 'This Week', 'This Month', 'This Year'];

export default function SocialMediaTraffic() {
  const { socialMedia } = useDashboard();
  const { darkMode }    = useSettings();
  const [period, setPeriod] = useState('This Month');

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-4">
        <p className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>Social Media Traffic</p>
        <PeriodDropdown options={PERIODS} value={period} onChange={setPeriod} darkMode={darkMode} />
      </div>
      <table className="w-full">
        <thead>
          <tr>
            {['Network', 'Visitors', 'Followers'].map(h => (
              <th key={h} className={`text-xs font-semibold uppercase text-left pb-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {socialMedia.map(({ name, color, visitors, followers, abbr }) => (
            <tr key={name} className={`transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}`}>
              <td className="py-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                    style={{ background: color, fontSize: 9 }}>
                    {abbr}
                  </span>
                  <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{name}</span>
                </div>
              </td>
              <td className={`py-2 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>{visitors}</td>
              <td className={`py-2 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>{followers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
