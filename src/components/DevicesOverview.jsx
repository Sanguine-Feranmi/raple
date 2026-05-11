import { Monitor, Laptop, Tablet, Smartphone } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';

const ICONS = { Computer: Monitor, Laptop, Tablet, 'Mobile Phone': Smartphone };

export default function DevicesOverview() {
  const { devices }  = useDashboard();
  const { darkMode } = useSettings();

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <p className={`font-semibold text-base mb-2 ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>Devices Overview</p>
      {devices.map(({ name, info, trend, up }) => {
        const Icon = ICONS[name];
        return (
          <div key={name} className={`flex items-center gap-4 py-3 border-b last:border-0 ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-blue-900/40' : 'bg-blue-50'}`}>
              <Icon size={18} className="text-blue-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>{name}</p>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{info}</p>
            </div>
            <span className={`text-xs font-semibold ${up ? 'text-emerald-500' : 'text-red-500'}`}>{trend}</span>
          </div>
        );
      })}
    </div>
  );
}
