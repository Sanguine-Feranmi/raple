import { PlusCircle } from 'lucide-react';
import CreditCard from './CreditCard';
import { useSettings } from '../../context/SettingsContext';

export default function PaymentMethodSection({ onAddCard }) {
  const { darkMode } = useSettings();
  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h2 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Payment Method</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <CreditCard type="visa"   amount="$95,400.00" last4="3814" expires="04/24" name="KEVIN GILBERT" />
        <CreditCard type="master" amount="$87,580.00" last4="5468" expires="12/22" name="KEVIN GILBERT" />
        <button
          onClick={onAddCard}
          className={`border-2 border-dashed rounded-2xl h-44 flex flex-col items-center justify-center gap-2 hover:border-blue-300 transition-colors cursor-pointer ${darkMode ? 'border-slate-600 hover:bg-slate-700' : 'border-gray-200 hover:bg-blue-50'}`}
        >
          <PlusCircle size={28} className={darkMode ? 'text-slate-500' : 'text-gray-300'} />
          <span className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>Add new card</span>
        </button>
      </div>
    </div>
  );
}
