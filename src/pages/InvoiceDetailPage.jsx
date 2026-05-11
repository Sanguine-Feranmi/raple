import { Box, Download, Printer } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { lineItems } from '../data/invoiceData';
import { useSettings } from '../context/SettingsContext';

const totals = [
  { label: 'Sub-Total', value: '$1,800.00' },
  { label: 'Vat Rate',  value: '$1,800.00' },
  { label: 'Vat Due',   value: '$1,800.00' },
];

export default function InvoiceDetailPage() {
  const { darkMode } = useSettings();
  const card = `rounded-xl border shadow-sm p-8 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`;

  return (
    <div>
      <PageHeader title="Invoice Detail" breadcrumb={['Home', 'Label', 'Invoice', 'Invoice Detail']} />

      <div className={card}>
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Box size={20} className="text-blue-500" />
              <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Raple</span>
            </div>
            <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>Hello Charles Hall,</p>
            <p className={`text-sm mt-0.5 ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
              This is the receipt for a payment of $268.00 (USD) you made to{' '}
              <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Raple - Admin Dashboard</span> Demo.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => window.print()}
              className={`border rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
              <Download size={15} /> Download
            </button>
            <button type="button" onClick={() => window.print()}
              className="bg-blue-500 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2">
              <Printer size={15} /> Print Invoice
            </button>
          </div>
        </div>

        <div className={`flex items-start justify-between py-4 border-y mb-6 flex-wrap gap-4 ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
          <div>
            <p className={`text-xs font-semibold uppercase mb-1 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Payment No.</p>
            <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>741037024</p>
          </div>
          <div className="text-right">
            <p className={`text-xs font-semibold uppercase mb-1 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Payment date</p>
            <p className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>October 2, 2021 – 03:45 pm</p>
          </div>
        </div>

        <div className="flex items-start justify-between mb-6 flex-wrap gap-6">
          <div>
            <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Company</p>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
              Street Address<br />State, City<br />Region, Postal Code<br />ltd@example.com
            </p>
          </div>
          <div className="text-right">
            <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Client</p>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
              Street Address<br />State, City<br />Region, Postal Code<br />ltd@example.com
            </p>
          </div>
        </div>

        <div className="overflow-x-auto mb-6">
          <table className="w-full">
            <thead>
              <tr className={`border ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-gray-50 border-gray-100'}`}>
                {['#', 'PRODUCT', 'QNT', 'UNIT', 'AMOUNT'].map((h, i) => (
                  <th key={h} className={`text-xs font-semibold uppercase px-4 py-3 ${darkMode ? 'text-slate-400' : 'text-gray-400'} ${i === 0 ? 'text-left w-8' : i === 1 ? 'text-left' : 'text-right'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lineItems.map((item, i) => (
                <tr key={i} className={`border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
                  <td className="px-4 py-3 text-sm font-bold text-blue-500">{i + 1}</td>
                  <td className="px-4 py-3">
                    <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.name}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{item.description}</p>
                  </td>
                  <td className={`px-4 py-3 text-sm text-right ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>{item.qty}</td>
                  <td className={`px-4 py-3 text-sm text-right ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>{item.unit}</td>
                  <td className={`px-4 py-3 text-sm font-semibold text-right ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <div className="w-64 space-y-2">
            {totals.map(row => (
              <div key={row.label} className={`flex justify-between text-sm border-b pb-2 ${darkMode ? 'text-slate-400 border-slate-700' : 'text-gray-500 border-gray-100'}`}>
                <span>{row.label}</span><span>{row.value}</span>
              </div>
            ))}
            <div className={`flex justify-between text-sm font-bold pt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <span>TOTAL DUE</span><span>$1,800.00</span>
            </div>
          </div>
        </div>

        <p className={`text-center text-sm mt-8 pt-6 border-t ${darkMode ? 'text-slate-400 border-slate-700' : 'text-gray-500 border-gray-100'}`}>
          Thank you very much for doing business with us. We look forward to working with you again!
        </p>
      </div>
    </div>
  );
}
