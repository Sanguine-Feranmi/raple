import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';
import PeriodDropdown   from './ui/PeriodDropdown';

const PERIODS = ['Today', 'This Week', 'This Month', 'This Year'];

export default function MostVisitedPage() {
  const { mostVisited } = useDashboard();
  const { darkMode }    = useSettings();
  const [period, setPeriod] = useState('This Month');

  const hasData = mostVisited.some(p => p.value > 0);

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-4">
        <p className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>Most Visited Page</p>
        <PeriodDropdown options={PERIODS} value={period} onChange={setPeriod} darkMode={darkMode} />
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={hasData ? mostVisited : [{ name: 'No data', value: 1, color: '#E5E7EB' }]}
            cx="50%" cy="50%" innerRadius={52} outerRadius={78}
            dataKey="value" paddingAngle={hasData ? 3 : 0}
          >
            {(hasData ? mostVisited : [{ color: '#E5E7EB' }]).map((d, i) => (
              <Cell key={i} fill={d.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB' }} />
        </PieChart>
      </ResponsiveContainer>

      <table className="w-full mt-4">
        <thead>
          <tr className={`border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
            {['Page Name', 'Total Users', 'Bounce Rate'].map(h => (
              <th key={h} className={`text-left text-xs uppercase pb-2 font-medium ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {mostVisited.map(r => (
            <tr key={r.name} className={`border-b last:border-0 ${darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-gray-50 hover:bg-gray-50'} transition-colors`}>
              <td className={`py-2.5 text-sm flex items-center gap-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: r.color }} />
                {r.name}
              </td>
              <td className={`py-2.5 text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{r.users}</td>
              <td className="py-2.5 text-sm font-medium text-emerald-500">{r.bounce}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
