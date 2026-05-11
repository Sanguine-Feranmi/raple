import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Grid2x2, Layers, Paintbrush,
  Boxes, Sliders, BookOpen, ChevronDown,
} from 'lucide-react';
import { ROUTES } from '../../utils/routes';
import { useSettings } from '../../context/SettingsContext';

const navTabs = [
  {
    id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard,
    route: ROUTES.DASHBOARD, items: [],
  },
  {
    id: 'pages', label: 'Pages', icon: Layers, route: null,
    items: [
      { label: 'Calendar',        route: ROUTES.CALENDAR      },
      { label: 'Kanban Board',    route: ROUTES.KANBAN        },
      { label: 'File Manager',    route: ROUTES.FILE_MANAGER  },
      { label: 'Profile',         route: ROUTES.PROFILE       },
      { label: 'Account Setting', route: ROUTES.ACCOUNT_SETTING },
      { label: 'Invoice',         route: ROUTES.INVOICE       },
      { label: 'Billing',         route: ROUTES.BILLING       },
      { label: 'Pricing Plans',   route: ROUTES.PRICING       },
      { label: 'FAQs',            route: ROUTES.FAQS          },
    ],
  },
  {
    id: 'components', label: 'UI Components', icon: Boxes, route: null,
    items: [
      { label: 'Cards',          route: ROUTES.COMPONENTS_CARDS   },
      { label: 'Tables',         route: ROUTES.COMPONENTS_TABLE   },
      { label: 'Form Elements',  route: ROUTES.COMPONENTS_FORMS   },
      { label: 'Widgets',        route: ROUTES.COMPONENTS_WIDGETS },
    ],
  },
  {
    id: 'docs', label: 'Documentation', icon: BookOpen,
    route: ROUTES.COMPONENTS_DOCS, items: [],
  },
];

function NavTab({ tab, isActive, darkMode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();
  const hasItems = tab.items.length > 0;

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (hasItems) setOpen(o => !o);
      else if (tab.route) navigate(tab.route);
    }
    if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onClick={() => {
          if (hasItems) setOpen(o => !o);
          else if (tab.route) navigate(tab.route);
        }}
        className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-colors h-14 cursor-pointer ${
          isActive
            ? 'text-blue-500 border-blue-500'
            : darkMode
              ? 'text-slate-300 border-transparent hover:text-blue-400 hover:border-blue-400'
              : 'text-gray-700 border-transparent hover:text-blue-500 hover:border-blue-300'
        }`}
      >
        <tab.icon size={16} />
        {tab.label}
        {hasItems && (
          <ChevronDown size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        )}
      </button>

      {hasItems && open && (
        <div className={`absolute top-full left-0 mt-0 rounded-b-xl shadow-lg border min-w-48 py-1 z-50 ${
          darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'
        }`}>
          {tab.items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => { navigate(item.route); setOpen(false); }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') { navigate(item.route); setOpen(false); }
                if (e.key === 'Escape') setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                darkMode
                  ? 'text-slate-300 hover:bg-slate-700 hover:text-blue-400'
                  : 'text-gray-700 hover:bg-blue-50 hover:text-blue-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HorizontalNavBar() {
  const location = useLocation();
  const { darkMode } = useSettings();

  return (
    <div className={`fixed top-14 left-0 right-0 h-14 border-b z-20 flex items-center px-6 gap-1 overflow-x-auto ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
      {navTabs.map(tab => (
        <NavTab
          key={tab.id}
          tab={tab}
          darkMode={darkMode}
          isActive={tab.route
            ? location.pathname === tab.route
            : tab.items.some(i => location.pathname.startsWith(i.route))
          }
        />
      ))}
    </div>
  );
}
