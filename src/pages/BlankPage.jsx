import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { ROUTES } from '../utils/routes';

export default function BlankPage() {
  const navigate = useNavigate();
  const { darkMode } = useSettings();
  return (
    <div>
      <PageHeader title="Blank Page" breadcrumb={['Home', 'Pages', 'Blank Page']} />
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-40 h-40 rounded-full bg-amber-400 flex items-center justify-center mb-6 text-6xl select-none">
          👊
        </div>
        <h2 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>This is awesome blank page</h2>
        <p className={`text-sm max-w-xs mx-auto mb-6 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
          Try adjusting your search or filter to find what you're looking for.
        </p>
        <button
          type="button"
          onClick={() => navigate(ROUTES.DASHBOARD)}
          className="bg-blue-500 text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2"
        >
          <Home size={16} /> Go To Home
        </button>
      </div>
    </div>
  );
}
