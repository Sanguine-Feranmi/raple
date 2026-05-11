import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

function VerticalPreview() {
  return (
    <svg viewBox="0 0 80 52" className="w-full h-auto" fill="none">
      <rect width="80" height="52" fill="#F9FAFB" />
      <rect x="0" y="0" width="18" height="52" fill="#E5E7EB" />
      <rect x="22" y="4" width="54" height="6" rx="1" fill="#E5E7EB" />
      <rect x="22" y="14" width="54" height="34" rx="1" fill="#F3F4F6" />
    </svg>
  );
}

function HorizontalPreview() {
  return (
    <svg viewBox="0 0 80 52" className="w-full h-auto" fill="none">
      <rect width="80" height="52" fill="#F9FAFB" />
      <rect x="0" y="0" width="80" height="8" fill="#E5E7EB" />
      <rect x="0" y="10" width="80" height="6" fill="#F3F4F6" />
      <rect x="0" y="20" width="80" height="32" rx="1" fill="#F3F4F6" />
    </svg>
  );
}

const sidebarOptions = [
  { value: 'white', label: 'White' },
  { value: 'black', label: 'Black' },
  { value: 'navy',  label: 'Navy Blue' },
];

function LayoutSelector() {
  const { layout, setLayout, darkMode } = useSettings();
  return (
    <div>
      <h3 className={`font-semibold text-sm mb-3 ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>Layout</h3>
      <div className="grid grid-cols-2 gap-3">
        {[
          { value: 'vertical',   label: 'Vertical',   Preview: VerticalPreview },
          { value: 'horizontal', label: 'Horizontal', Preview: HorizontalPreview },
        ].map(({ value, label, Preview }) => (
          <label key={value} className="cursor-pointer">
            <div className={`border-2 rounded-xl overflow-hidden transition-colors ${layout === value ? 'border-blue-500' : darkMode ? 'border-slate-600' : 'border-gray-200'}`}>
              <Preview />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input type="radio" name="layout" value={value} checked={layout === value}
                onChange={() => setLayout(value)} className="accent-blue-500 w-4 h-4 cursor-pointer" />
              <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{label}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

function SidebarColorSelector() {
  const { sidebarColor, setSidebarColor, darkMode } = useSettings();
  return (
    <div className={`border-t pt-5 ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
      <h3 className={`font-semibold text-sm mb-3 ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>Left Side Bar</h3>
      <div className="space-y-3">
        {sidebarOptions.map(({ value, label }) => (
          <label key={value} className="flex items-center gap-3 cursor-pointer">
            <input type="radio" name="sidebarColor" value={value} checked={sidebarColor === value}
              onChange={() => setSidebarColor(value)} className="accent-blue-500 w-4 h-4 cursor-pointer" />
            <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default function SettingsPanel({ onClose }) {
  const { resetToDefault, darkMode } = useSettings();

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300" />

      <div className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white dark:bg-slate-800 shadow-2xl z-50 flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-slate-700">
          <h2 className="font-semibold text-lg text-gray-900 dark:text-white">Settings</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
            <X size={18} className="text-gray-400 hover:text-gray-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <LayoutSelector />
          <SidebarColorSelector />
        </div>

        <div className="px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex gap-3">
          <button
            onClick={() => { resetToDefault(); }}
            className={`flex-1 px-4 py-2.5 border rounded-lg text-sm font-medium transition-colors cursor-pointer ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
          >
            Reset To Default
          </button>
          <button
            onClick={() => window.open('https://raple.app/pricing', '_blank', 'noopener,noreferrer')}
            className="flex-1 px-4 py-2.5 bg-blue-500 rounded-lg text-sm font-medium text-white hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            Purchase Now
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
