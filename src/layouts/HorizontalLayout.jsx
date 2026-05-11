import TopBlackBar from '../components/horizontal/TopBlackBar';
import HorizontalNavBar from '../components/horizontal/HorizontalNavBar';
import { useSettings } from '../context/SettingsContext';

export default function HorizontalLayout({ children }) {
  const { darkMode } = useSettings();
  return (
    <div className={`flex flex-col min-h-screen ${darkMode ? 'bg-slate-900' : 'bg-[#F8F9FC]'}`}>
      <TopBlackBar />
      <HorizontalNavBar />
      <main className={`mt-28 p-6 flex-1 overflow-y-auto ${darkMode ? 'bg-slate-900' : 'bg-[#F8F9FC]'}`}>
        {children}
      </main>
    </div>
  );
}
