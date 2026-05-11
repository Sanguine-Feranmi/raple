import { AreaChart, Area, BarChart, Bar, LineChart, Line, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import UserOverviewChart  from '../components/UserOverviewChart';
import MostVisitedPage    from '../components/MostVisitedPage';
import BrowserOverview    from '../components/BrowserOverview';
import UserLocation       from '../components/UserLocation';
import DevicesOverview    from '../components/DevicesOverview';
import SocialMediaTraffic from '../components/SocialMediaTraffic';
import CalendarWidget     from '../components/CalendarWidget';
import OperatingSystem    from '../components/OperatingSystem';
import { useAuth }        from '../context/AuthContext';
import { useDashboard }   from '../context/DashboardContext';
import { useSettings }    from '../context/SettingsContext';
import { ROUTES }         from '../utils/routes';

function MiniChart({ type, data, color, color2 }) {
  const m = { top: 4, right: 0, left: 0, bottom: 0 };
  if (type === 'bar') return (
    <ResponsiveContainer width="100%" height={60}>
      <BarChart data={data} margin={m}>
        <Bar dataKey="v" fill={color} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
  if (type === 'dual') return (
    <ResponsiveContainer width="100%" height={60}>
      <LineChart margin={m}>
        <Line data={data}        type="monotone" dataKey="v" stroke={color}        strokeWidth={2} dot={false} />
        <Line data={color2?.data} type="monotone" dataKey="v" stroke={color2?.color} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
  if (type === 'area') return (
    <ResponsiveContainer width="100%" height={60}>
      <AreaChart data={data} margin={m}>
        <defs>
          <linearGradient id={`ag-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.15} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2}
          fill={`url(#ag-${color.replace('#', '')})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
  return (
    <ResponsiveContainer width="100%" height={60}>
      <LineChart data={data} margin={m}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

function StatCard({ title, value, trend, trendDir, chartType, chartData, chartColor, chartColor2 }) {
  const { darkMode } = useSettings();
  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center justify-between mb-1">
        <p className={`text-xs font-medium uppercase tracking-wide ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{title}</p>
        <span className={`text-xs font-semibold flex items-center gap-1 ${trendDir === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
          {trendDir === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend}
        </span>
      </div>
      <p className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{value}</p>
      <div className="mt-3">
        <MiniChart type={chartType} data={chartData} color={chartColor} color2={chartColor2} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user }      = useAuth();
  const { statCards } = useDashboard();
  const { darkMode }  = useSettings();
  const navigate      = useNavigate();
  const firstName     = user?.name?.split(' ')[0] ?? 'there';

  return (
    <div>
      <div className="mb-6">
        <h1 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>👋 Hey, {firstName}.</h1>
        <p className={`text-sm mt-0.5 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Here is all your Raple analytics overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map(c => (
          <StatCard key={c.title}
            title={c.title} value={c.value} trend={c.trend} trendDir={c.trendDir}
            chartType={c.chartType} chartData={c.chartData}
            chartColor={c.chartColor} chartColor2={c.chartColor2} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4">
        <div className="xl:col-span-2"><UserOverviewChart /></div>
        <MostVisitedPage />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        <BrowserOverview />
        <UserLocation />
        <DevicesOverview />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        <SocialMediaTraffic />
        <CalendarWidget />
        <OperatingSystem />
      </div>

      <footer className={`mt-8 pt-4 border-t flex items-center justify-between text-xs flex-wrap gap-3 ${darkMode ? 'border-slate-700 text-slate-500' : 'border-gray-200 text-gray-400'}`}>
        <span>© 2024 · Raple dashboard.</span>
        <div className="flex gap-4">
          <button type="button" onClick={() => navigate(ROUTES.COMPONENTS_DOCS)} className="hover:text-blue-500 cursor-pointer transition-colors">Documentation</button>
          <button type="button" onClick={() => navigate(ROUTES.FAQS)}            className="hover:text-blue-500 cursor-pointer transition-colors">FAQs</button>
          <button type="button" onClick={() => navigate(ROUTES.BILLING)}         className="hover:text-blue-500 cursor-pointer transition-colors">Billing</button>
        </div>
      </footer>
    </div>
  );
}
