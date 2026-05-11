import { useEffect, useRef, useState } from 'react';
import { Search, LayoutGrid, Bell, ChevronDown, Menu, LayoutTemplate, Sun, Moon, LogOut } from 'lucide-react';
import NotificationPanel from './NotificationPanel';
import SettingsPanel     from './SettingsPanel';
import { useSettings }   from '../context/SettingsContext';
import { useAuth }       from '../context/AuthContext';
import { useDashboard }  from '../context/DashboardContext';
import { useNavigate }   from 'react-router-dom';
import { ROUTES }        from '../utils/routes';

export default function Topbar({ onMenuClick }) {
  const [notifOpen,    setNotifOpen]    = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { setLayout, darkMode, toggleDarkMode } = useSettings();
  const { user, logout } = useAuth();
  const { notifications } = useDashboard();
  const notifCount = notifications.length;
  const navigate  = useNavigate();
  const panelRef  = useRef(null);
  const userRef   = useRef(null);

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  useEffect(() => {
    const onMouse = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setNotifOpen(false);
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

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 md:left-52 h-14 border-b z-20 flex items-center justify-between px-4 transition-colors ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className={`md:hidden cursor-pointer transition-colors ${darkMode ? 'text-slate-300' : 'text-gray-500'}`}
            onClick={onMenuClick}
          >
            <Menu size={20} />
          </button>
          <div className={`flex items-center gap-2 rounded-lg px-3 py-1.5 w-56 sm:w-64 ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
            <Search size={16} className={darkMode ? 'text-slate-400 shrink-0' : 'text-gray-400 shrink-0'} />
            <input
              placeholder="Search..."
              className={`bg-transparent text-sm outline-none w-full ${darkMode ? 'text-slate-200 placeholder:text-slate-500' : 'text-gray-700'}`}
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            title={darkMode ? 'Switch to Light mode' : 'Switch to Dark mode'}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${darkMode ? 'text-yellow-400 hover:bg-slate-700' : 'text-gray-500 hover:text-blue-500 hover:bg-gray-100'}`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Layout toggle */}
          <button
            type="button"
            onClick={() => setLayout('horizontal')}
            title="Switch to Horizontal layout"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-gray-500 hover:text-blue-500 hover:bg-gray-100'}`}
          >
            <LayoutTemplate size={18} />
          </button>

          {/* Settings */}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-gray-500 hover:text-blue-500 hover:bg-gray-100'}`}
          >
            <LayoutGrid size={18} />
          </button>

          {/* Notifications */}
          <div className="relative" ref={panelRef}>
            <button
              type="button"
              onClick={() => setNotifOpen(o => !o)}
              className={`relative p-1.5 rounded-full transition-colors cursor-pointer ${notifOpen ? 'ring-2 ring-blue-100' : ''} ${darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-gray-500'}`}
            >
              <Bell size={18} className={notifOpen ? 'text-blue-500' : ''} />
              {notifCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                  {notifCount > 9 ? '9+' : notifCount}
                </span>
              )}
            </button>
            <div className={`transition-all duration-200 ease-out ${notifOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
              <NotificationPanel onClose={() => setNotifOpen(false)} />
            </div>
          </div>

          {/* User avatar + dropdown */}
          <div className="relative" ref={userRef}>
            <button
              type="button"
              onClick={() => setUserMenuOpen(o => !o)}
              className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-semibold cursor-pointer hover:ring-2 hover:ring-orange-300 transition-all"
            >
              {initials}
            </button>
            {userMenuOpen && (
              <div className={`absolute right-0 top-full mt-2 w-48 rounded-xl shadow-lg border py-1 z-50 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
                <div className={`px-4 py-2.5 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
                  <p className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-gray-900'}`}>{user?.name ?? 'User'}</p>
                  <p className={`text-xs truncate ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{user?.email ?? ''}</p>
                </div>
                <button
                  type="button"
                  onClick={() => { setUserMenuOpen(false); navigate(ROUTES.PROFILE); }}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => { setUserMenuOpen(false); navigate(ROUTES.ACCOUNT_SETTING); }}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  Account Settings
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2"
                >
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
    </>
  );
}
