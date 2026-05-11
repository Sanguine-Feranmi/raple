import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';
import PeriodDropdown   from './ui/PeriodDropdown';

const yTicks    = [0, 100, 500, 1000, 10000, 50000];
const formatY   = (v) => v >= 1000 ? `${v / 1000}K` : v === 0 ? '0' : String(v);

function CustomTooltip({ active, payload, label, darkMode }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={`border rounded-lg shadow-md px-3 py-2 ${darkMode ? 'bg-slate-800 border-slate-600 text-slate-200' : 'bg-white border-gray-200 text-gray-700'}`}>
      <p className="text-xs font-semibold">{label}</p>
      <p className="text-xs text-blue-500 mt-0.5">{payload[0].value.toLocaleString()} users</p>
    </div>
  );
}

const PERIODS = ['Today', 'This Week', 'This Month', 'This Year'];

export default function UserOverviewChart() {
  const { userOverview } = useDashboard();
  const { darkMode }     = useSettings();
  const [period, setPeriod] = useState('This Month');

  // Slice data based on selected period
  const sliced = period === 'Today'      ? userOverview.slice(-1)
               : period === 'This Week'  ? userOverview.slice(-7)
               : period === 'This Year'  ? userOverview
               : userOverview.slice(-30);

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-4">
        <p className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>User Overview</p>
        <PeriodDropdown options={PERIODS} value={period} onChange={setPeriod} darkMode={darkMode} />
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={sliced} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={darkMode ? '#334155' : '#F3F4F6'} />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: darkMode ? '#94A3B8' : '#9CA3AF' }} axisLine={false} tickLine={false} />
          <YAxis ticks={yTicks} tickFormatter={formatY} tick={{ fontSize: 11, fill: darkMode ? '#94A3B8' : '#9CA3AF' }} axisLine={false} tickLine={false} width={36} />
          <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
          <Area type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} fill="url(#userGrad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
