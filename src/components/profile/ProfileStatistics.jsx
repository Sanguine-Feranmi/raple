import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useSettings } from '../../context/SettingsContext';
import { chartData } from '../../data/profileData';

const FILTERS = {
  'This Month': chartData.slice(-1),
  'Last Month': chartData.slice(-2, -1),
  'This Year':  chartData,
};

export default function ProfileStatistics() {
  const [period, setPeriod] = useState('This Year');
  const { darkMode } = useSettings();
  const data = FILTERS[period] ?? chartData;

  // Override Recharts tooltip inline style for dark mode
  const tooltipStyle = darkMode
    ? { borderRadius: '8px', border: '1px solid #334155', fontSize: 12, backgroundColor: '#1E293B', color: '#CBD5E1' }
    : { borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: 12 };

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Statistics</h3>
        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className={`border rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-blue-400 cursor-pointer ${
            darkMode ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-gray-200 text-gray-600'
          }`}
        >
          {Object.keys(FILTERS).map(k => <option key={k}>{k}</option>)}
        </select>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="profileGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}    />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: darkMode ? '#64748B' : '#9CA3AF' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: darkMode ? '#64748B' : '#9CA3AF' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} fill="url(#profileGrad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
