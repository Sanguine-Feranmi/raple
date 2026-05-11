import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';

export default function OperatingSystem() {
  const { osData }   = useDashboard();
  const { darkMode } = useSettings();

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <p className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>Operating System</p>
      <div className="grid grid-cols-3 gap-4 mt-4">
        {osData.map(({ name, category, usage, bg, abbr }) => (
          <div key={name} className="flex flex-col items-center gap-1 text-center">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
              style={{ background: bg }}>
              {abbr}
            </div>
            <p className={`text-[10px] uppercase leading-tight ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{category}</p>
            <p className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>{name}</p>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{usage}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
