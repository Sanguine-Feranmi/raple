import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export default function PageHeader({ title, breadcrumb, inline = false }) {
  const { darkMode } = useSettings();
  return (
    <div className={inline ? 'inline-block' : 'mb-6'}>
      <h1 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
      <nav className={`flex items-center gap-1 text-xs mt-0.5 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
        {breadcrumb.map((crumb, i) => (
          <React.Fragment key={i}>
            {i > 0 && <ChevronRight size={12} />}
            <span className={i === breadcrumb.length - 1 ? (darkMode ? 'text-slate-300' : 'text-gray-600') : ''}>{crumb}</span>
          </React.Fragment>
        ))}
      </nav>
    </div>
  );
}
