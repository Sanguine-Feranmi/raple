import { useState, useRef, useEffect } from 'react';
import { Box, LayoutGrid, Bell, ChevronDown, LayoutTemplate, Sun, Moon, LogOut } from 'lucide-react';
import { useSettings }   from '../../context/SettingsContext';
import { useAuth }       from '../../context/AuthContext';
import { useNavigate }   from 'react-router-dom';
import { ROUTES }        from '../../utils/routes';
import NotificationPanel from '../NotificationPanel';
import SettingsPanel     from '../SettingsPanel';

export default function TopBlackBar() {
  const { setLayout, darkMode, toggleDarkMode } = useSettings();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notifOpen,    setNotifOpen]    = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const notifRef = useRef(null);
  const userRef  = useRef(null);

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  useEffect(() => {
    const onMouse = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (userRef.current  && !userRef.current.contains(e.target))  setUserMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { setNotifOpen(false); setSettingsOpen(false); setUserMenuOpen(false); }
    };
    document.addEventListener('mousedown', onMouse);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onMouse);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-14 bg-gray-900 z-30 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Box size={20} className="text-blue-500" />
          <span className="font-bold text-lg text-white">Raple</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleDarkMode}
            title={darkMode ? 'Light mode' : 'Dark mode'}
            className="text-white/70 hover:text-white cursor-pointer transition-colors"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setLayout('vertical')}
            title="Switch to Vertical layout"
            className="text-white/70 hover:text-white cursor-pointer transition-colors"
          >
            <LayoutTemplate size={20} />
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="text-white/70 hover:text-white cursor-pointer transition-colors"
          >
            <LayoutGrid size={20} />
          </button>

          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen(o => !o)}
              className="relative text-white/70 hover:text-white cursor-pointer transition-colors"
            >
              <Bell size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className={`transition-all duration-200 ease-out ${notifOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
              <NotificationPanel onClose={() => setNotifOpen(false)} />
            </div>
          </div>

          <div className="relative" ref={userRef}>
            <button
              type="button"
              onClick={() => setUserMenuOpen(o => !o)}
              className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-semibold cursor-pointer hover:ring-2 hover:ring-orange-300 transition-all"
            >
              {initials}
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                <button
                  type="button"
                  onClick={() => { setUserMenuOpen(false); navigate(ROUTES.PROFILE); }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => { setUserMenuOpen(false); logout(); navigate(ROUTES.LOGIN); }}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </>
  );
}
