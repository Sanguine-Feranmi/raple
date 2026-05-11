import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export default function InvoicePagination({ total = 16, perPage = 8 }) {
  const [current, setCurrent] = useState(2);
  const pages = Math.ceil(total / perPage);
  const { darkMode } = useSettings();

  return (
    <div className={`flex items-center justify-between px-5 py-4 border-t ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
      <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
        Showing {(current - 1) * perPage + 1} to {Math.min(current * perPage, total)} of {total} entries
      </span>
      <div className="flex items-center gap-1">
        <button onClick={() => setCurrent(p => Math.max(1, p - 1))}
          className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-gray-400 hover:bg-gray-100'}`}>
          <ChevronLeft size={16} />
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
          <button key={n} onClick={() => setCurrent(n)}
            className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
              n === current ? 'bg-blue-500 text-white' : darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-gray-500 hover:bg-gray-100'
            }`}>
            {String(n).padStart(2, '0')}
          </button>
        ))}
        <button onClick={() => setCurrent(p => Math.min(pages, p + 1))}
          className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-gray-400 hover:bg-gray-100'}`}>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
