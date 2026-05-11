import { useState } from 'react';
import { MoreVertical, Download, Printer, Trash2 } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

function StatusBadge({ status }) {
  const isPending = status === 'Pending';
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isPending ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
      {status}
    </span>
  );
}

export default function PaymentHistoryTable({ rows }) {
  const [openMenu, setOpenMenu] = useState(null);
  const { darkMode } = useSettings();

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[800px]">
        <thead>
          <tr className={`border-b ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-gray-50 border-gray-100'}`}>
            {['Invoice No', 'Invoice Date', 'Date Paid', 'Status', 'Payment Method', 'Subscription', 'Amount', ''].map((h, i) => (
              <th key={i} className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id} className={`border-b transition-colors ${darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-gray-50 hover:bg-gray-50'}`}>
              <td className={`px-4 py-3 text-sm font-mono ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{row.no}</td>
              <td className={`px-4 py-3 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{row.invoiceDate}</td>
              <td className={`px-4 py-3 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{row.datePaid}</td>
              <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
              <td className={`px-4 py-3 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{row.method}</td>
              <td className={`px-4 py-3 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{row.subscription}</td>
              <td className={`px-4 py-3 text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{row.amount}</td>
              <td className="px-4 py-3 relative">
                <button
                  onClick={() => setOpenMenu(openMenu === row.id ? null : row.id)}
                  className={`p-1.5 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-600' : 'hover:bg-gray-100'}`}
                >
                  <MoreVertical size={15} className={darkMode ? 'text-slate-400' : 'text-gray-400'} />
                </button>
                {openMenu === row.id && (
                  <div className={`absolute right-4 top-10 rounded-xl shadow-lg border py-1 w-32 z-10 ${darkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-gray-100'}`}>
                    {[
                      { icon: Download, label: 'Download', cls: darkMode ? 'text-slate-300' : 'text-gray-700', action: () => window.print() },
                      { icon: Printer,  label: 'Print',    cls: darkMode ? 'text-slate-300' : 'text-gray-700', action: () => window.print() },
                      { icon: Trash2,   label: 'Delete',   cls: 'text-red-500',                                action: () => setOpenMenu(null) },
                    ].map(({ icon: Icon, label, cls, action }) => (
                      <button key={label} type="button" onClick={() => { action(); setOpenMenu(null); }}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${cls} ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}`}>
                        <Icon size={14} /> {label}
                      </button>
                    ))}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
