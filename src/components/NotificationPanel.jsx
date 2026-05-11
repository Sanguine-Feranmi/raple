import NotificationItem from './NotificationItem';
import { useDashboard } from '../context/DashboardContext';
import { useSettings }  from '../context/SettingsContext';

export default function NotificationPanel({ onClose }) {
  const { notifications, dismissNotification, clearNotifications } = useDashboard();
  const { darkMode } = useSettings();

  return (
    <div className={`absolute top-full right-0 mt-2 w-80 rounded-xl shadow-xl border z-50 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className={`flex items-center justify-between px-4 py-3 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
        <span className={`font-semibold text-base ${darkMode ? 'text-slate-100' : 'text-gray-900'}`}>
          Notifications {notifications.length > 0 && <span className={`text-xs font-normal ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>({notifications.length})</span>}
        </span>
        <button
          type="button"
          onClick={clearNotifications}
          className="text-sm text-blue-500 hover:text-blue-600 transition-colors cursor-pointer"
        >
          Clear All
        </button>
      </div>
      <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
        {notifications.length === 0
          ? <p className={`text-sm text-center py-8 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>No notifications</p>
          : notifications.map(n => (
              <NotificationItem
                key={n.id}
                {...n}
                darkMode={darkMode}
                onDismiss={() => dismissNotification(n.id)}
              />
            ))
        }
      </div>
    </div>
  );
}
