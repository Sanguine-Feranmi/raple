import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Box, LayoutDashboard, Calendar, Columns2, FolderOpen, Lock,
  User, FileText, CreditCard, Tag, HelpCircle, File,
  Layers, BookOpen, TextCursorInput, LayoutList, ChevronDown, X,
} from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { ROUTES }      from '../utils/routes';

const groups = [
  {
    label: 'DASHBOARD',
    items: [
      { to: ROUTES.DASHBOARD,    icon: LayoutDashboard, label: 'Dashboard'      },
      { to: ROUTES.CALENDAR,     icon: Calendar,        label: 'Calendar'       },
      { to: ROUTES.KANBAN,       icon: Columns2,        label: 'Kanban Board'   },
      { to: ROUTES.FILE_MANAGER, icon: FolderOpen,      label: 'File Manager'   },
      { to: ROUTES.LOGIN,        icon: Lock,            label: 'Authentication' },
    ],
  },
  {
    label: 'PAGES',
    items: [
      { to: ROUTES.PROFILE,         icon: User,       label: 'Profile'         },
      { to: ROUTES.ACCOUNT_SETTING, icon: User,       label: 'Account Setting' },
      { to: ROUTES.INVOICE,         icon: FileText,   label: 'Invoice'         },
      { to: ROUTES.INVOICE_DETAIL_FN(1), icon: FileText, label: 'Invoice Detail' },
      { to: ROUTES.BILLING,         icon: CreditCard, label: 'Billing'         },
      { to: ROUTES.PRICING,         icon: Tag,        label: 'Pricing Plans'   },
      { to: ROUTES.FAQS,            icon: HelpCircle, label: 'FAQs'            },
      { to: ROUTES.BLANK,           icon: File,       label: 'Blank Page'      },
    ],
  },
  {
    label: 'COMPONENTS',
    items: [
      { to: ROUTES.COMPONENTS_CARDS,   icon: CreditCard,      label: 'Card'          },
      { to: ROUTES.COMPONENTS_TABLE,   icon: LayoutList,      label: 'Table'         },
      { to: ROUTES.COMPONENTS_FORMS,   icon: TextCursorInput, label: 'Form Elements' },
      { to: ROUTES.COMPONENTS_WIDGETS, icon: Layers,          label: 'Widgets'       },
      { to: ROUTES.COMPONENTS_DOCS,    icon: BookOpen,        label: 'Documentation' },
    ],
  },
];

const sidebarThemes = {
  white: { aside: 'bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 text-gray-700',  inactive: 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700', active: 'bg-blue-50 dark:bg-blue-900/30 text-blue-500', label: 'text-gray-400 dark:text-slate-500', logo: 'text-gray-900 dark:text-white' },
  black: { aside: 'bg-gray-900 border-r border-gray-800 text-gray-200',  inactive: 'text-gray-300 hover:bg-gray-800', active: 'bg-gray-700 text-white', label: 'text-gray-500', logo: 'text-white' },
  navy:  { aside: 'bg-[#1E3A5F] border-r border-blue-900 text-blue-100', inactive: 'text-blue-200 hover:bg-blue-800/40', active: 'bg-blue-700 text-white', label: 'text-blue-300', logo: 'text-white' },
};

export default function Sidebar({ open, onClose }) {
  const { sidebarColor } = useSettings();
  const theme = sidebarThemes[sidebarColor] ?? sidebarThemes.white;

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/30 z-20 md:hidden" onClick={onClose} />
      )}
      <aside className={`fixed left-0 top-0 h-screen w-52 z-30 flex flex-col transition-colors duration-300 transition-transform duration-200 ${theme.aside} ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className={`h-14 flex items-center justify-between px-4 border-b ${sidebarColor === 'white' ? (theme.aside.includes('dark:bg-slate-800') ? 'border-gray-200 dark:border-slate-700' : 'border-gray-200') : 'border-gray-700'}`}>
          <div className="flex items-center gap-2">
            <Box size={20} className="text-blue-500" />
            <span className={`font-bold text-lg ${theme.logo}`}>Raple</span>
          </div>
          <button className="md:hidden text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          {groups.map(group => (
            <div key={group.label}>
              <p className={`text-[10px] font-semibold uppercase tracking-widest px-3 pt-4 pb-1 ${theme.label}`}>
                {group.label}
              </p>
              {group.items.map(({ to, icon: Icon, label, sub }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === ROUTES.DASHBOARD}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive ? theme.active : theme.inactive
                    }`
                  }
                >
                  <Icon size={16} />
                  <span className="flex-1 text-left">{label}</span>
                  {sub && <ChevronDown size={14} />}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
