import { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

function stored(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}

export function SettingsProvider({ children }) {
  const [layout,       _setLayout]       = useState(() => stored('layout',       'vertical'));
  const [sidebarColor, _setSidebarColor] = useState(() => stored('sidebarColor', 'white'));
  const [darkMode,     _setDarkMode]     = useState(() => stored('darkMode',     'false') === 'true');

  const setLayout = (v) => {
    _setLayout(v);
    localStorage.setItem('layout', v);
  };

  const setSidebarColor = (v) => {
    _setSidebarColor(v);
    localStorage.setItem('sidebarColor', v);
  };

  const toggleDarkMode = () => {
    _setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('darkMode', String(next));
      return next;
    });
  };

  // Apply dark class to <html> so Tailwind dark: variants work
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const resetToDefault = () => {
    setLayout('vertical');
    setSidebarColor('white');
    _setDarkMode(false);
    localStorage.setItem('darkMode', 'false');
    document.documentElement.classList.remove('dark');
  };

  return (
    <SettingsContext.Provider value={{
      layout, setLayout,
      sidebarColor, setSidebarColor,
      darkMode, toggleDarkMode,
      resetToDefault,
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
