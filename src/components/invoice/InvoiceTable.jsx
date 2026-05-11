import InvoiceTableRow from './InvoiceTableRow';
import { useSettings } from '../../context/SettingsContext';

const HEADERS = ['', 'Invoice No', 'Subject', 'Client', 'VAT No', 'Date', 'Status', 'Price', '', ''];

export default function InvoiceTable({ invoices }) {
  const { darkMode } = useSettings();
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px]">
        <thead>
          <tr className={`border-b ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-gray-50 border-gray-100'}`}>
            {HEADERS.map((h, i) => (
              <th key={i} className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {invoices.map(inv => <InvoiceTableRow key={inv.id} invoice={inv} />)}
        </tbody>
      </table>
    </div>
  );
}
