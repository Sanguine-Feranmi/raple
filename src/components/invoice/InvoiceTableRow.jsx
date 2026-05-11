import { useState } from 'react';
import { Download, MoreVertical, Eye, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { ROUTES } from '../../utils/routes';

export default function InvoiceTableRow({ invoice }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isPending  = invoice.status === 'Pending';
  const isSelected = invoice.selected;
  const navigate   = useNavigate();
  const { darkMode } = useSettings();

  return (
    <tr className={`border-b transition-colors ${
      darkMode
        ? `border-slate-700 ${isSelected ? 'bg-blue-900/20' : 'hover:bg-slate-700'}`
        : `border-gray-50 ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}`
    }`}>
      <td className="px-4 py-3 w-10">
        <input type="checkbox" defaultChecked={isSelected} className="accent-blue-500 w-4 h-4" />
      </td>
      <td className={`px-4 py-3 text-sm font-mono ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{invoice.no}</td>
      <td className={`px-4 py-3 text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>{invoice.subject}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-base">{invoice.client.flag}</span>
          <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{invoice.client.name}</span>
        </div>
      </td>
      <td className={`px-4 py-3 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{invoice.vatNo}</td>
      <td className={`px-4 py-3 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{invoice.date}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${isPending ? 'bg-amber-400' : 'bg-emerald-500'}`} />
          <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{invoice.status}</span>
        </div>
      </td>
      <td className={`px-4 py-3 text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{invoice.price}</td>
      <td className="px-4 py-3">
        <button type="button" onClick={() => window.print()}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            isSelected ? 'bg-blue-500 text-white hover:bg-blue-600' : 'border border-blue-200 text-blue-500 hover:bg-blue-50'
          }`}>
          <Download size={13} /> Download
        </button>
      </td>
      <td className="px-4 py-3 w-8 relative">
        <button type="button" onClick={() => setMenuOpen(o => !o)}
          className={`p-1 rounded transition-colors ${darkMode ? 'hover:bg-slate-600' : 'hover:bg-gray-100'}`}>
          <MoreVertical size={15} className={darkMode ? 'text-slate-400' : 'text-gray-400'} />
        </button>
        {menuOpen && (
          <div className={`absolute right-4 top-10 rounded-xl shadow-lg border py-1 w-36 z-10 ${darkMode ? 'bg-slate-800 border-slate-600' : 'bg-white border-gray-100'}`}>
            <button type="button" onClick={() => { setMenuOpen(false); navigate(ROUTES.INVOICE_DETAIL_FN(invoice.id)); }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <Eye size={14} /> View
            </button>
            <button type="button" onClick={() => { setMenuOpen(false); window.print(); }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <Download size={14} /> Download
            </button>
            <button type="button" onClick={() => setMenuOpen(false)}
              className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-red-50'}`}>
              <Trash2 size={14} /> Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}
