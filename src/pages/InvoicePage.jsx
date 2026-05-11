import PageHeader from '../components/ui/PageHeader';
import InvoiceTable from '../components/invoice/InvoiceTable';
import InvoicePagination from '../components/invoice/InvoicePagination';
import { invoiceData } from '../data/invoiceData';
import { useSettings } from '../context/SettingsContext';

export default function InvoicePage() {
  const { darkMode } = useSettings();
  return (
    <div>
      <PageHeader title="Invoice" breadcrumb={['Home', 'Pages', 'Invoice']} />
      <div className={`rounded-xl border shadow-sm overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
        <div className={`px-5 py-4 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
          <h2 className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Invoice</h2>
        </div>
        <InvoiceTable invoices={invoiceData} />
        <InvoicePagination total={16} perPage={8} />
      </div>
    </div>
  );
}
