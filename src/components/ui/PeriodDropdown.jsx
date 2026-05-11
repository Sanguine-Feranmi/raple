import { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown } from 'lucide-react';

export default function PeriodDropdown({ options, value, onChange, darkMode }) {
  const [open,    setOpen]    = useState(false);
  const [focused, setFocused] = useState(-1);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
        setFocused(options.indexOf(value));
      }
      return;
    }
    if (e.key === 'Escape')    { e.preventDefault(); setOpen(false); setFocused(-1); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setFocused(i => Math.min(i + 1, options.length - 1)); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setFocused(i => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && focused >= 0) {
      e.preventDefault();
      onChange(options[focused]);
      setOpen(false);
      setFocused(-1);
    }
  }, [open, focused, options, value, onChange]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => { setOpen(o => !o); setFocused(options.indexOf(value)); }}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex items-center gap-1 text-sm border rounded-lg px-3 py-1 transition-colors ${
          darkMode
            ? 'text-slate-300 border-slate-600 hover:border-blue-400 hover:text-blue-400 bg-slate-700'
            : 'text-gray-500 border-gray-200 hover:border-blue-300 hover:text-blue-500 bg-white'
        }`}
      >
        {value} <ChevronDown size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute right-0 top-full mt-1 rounded-xl shadow-lg border py-1 z-50 min-w-[130px] ${
            darkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-gray-100'
          }`}
        >
          {options.map((opt, i) => (
            <li
              key={opt}
              role="option"
              aria-selected={opt === value}
              onClick={() => { onChange(opt); setOpen(false); setFocused(-1); }}
              onMouseEnter={() => setFocused(i)}
              className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                i === focused
                  ? 'bg-blue-500 text-white'
                  : opt === value
                    ? darkMode ? 'text-blue-400 bg-slate-700' : 'text-blue-500 bg-blue-50'
                    : darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
