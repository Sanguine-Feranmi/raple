import { CheckCircle, AlertTriangle, FileText, X } from 'lucide-react';

function NotificationIcon({ type, avatarUrl, darkMode }) {
  if (type === 'avatar') return (
    <img src={avatarUrl} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0 mt-0.5" />
  );
  if (type === 'success') return (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${darkMode ? 'bg-emerald-900/40' : 'bg-emerald-50'}`}>
      <CheckCircle size={18} className="text-emerald-500" />
    </div>
  );
  if (type === 'warning') return (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${darkMode ? 'bg-red-900/40' : 'bg-red-50'}`}>
      <AlertTriangle size={18} className="text-red-500" />
    </div>
  );
  if (type === 'update') return (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${darkMode ? 'bg-blue-900/40' : 'bg-blue-50'}`}>
      <FileText size={18} className="text-blue-500" />
    </div>
  );
  return null;
}

export default function NotificationItem({ type, message, timestamp, avatarUrl, onDismiss, darkMode }) {
  return (
    <div className={`flex items-start gap-3 px-4 py-3 transition-colors cursor-pointer group ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}`}>
      <NotificationIcon type={type} avatarUrl={avatarUrl} darkMode={darkMode} />
      <div className="flex-1 min-w-0">
        <p className={`text-sm leading-snug ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{message}</p>
        <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{timestamp}</p>
      </div>
      {onDismiss && (
        <button type="button" onClick={e => { e.stopPropagation(); onDismiss(); }}
          className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all flex-shrink-0 ${darkMode ? 'hover:bg-slate-600' : 'hover:bg-gray-200'}`}>
          <X size={12} className={darkMode ? 'text-slate-400' : 'text-gray-400'} />
        </button>
      )}
    </div>
  );
}
