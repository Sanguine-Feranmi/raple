import { Clock, CreditCard, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/routes';

export default function NextInvoiceCard() {
  const navigate = useNavigate();
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6 flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Next Invoice</p>
          <p className="text-4xl font-bold text-gray-900">$129.99</p>
          <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
            <Clock size={14} className="text-gray-400" />
            Due on Jan 1, 2022
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
          <CreditCard size={22} className="text-blue-500" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => navigate(ROUTES.BILLING)}
        className="mt-4 bg-blue-500 text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 w-fit"
      >
        Pay Now <ArrowRight size={14} />
      </button>
    </div>
  );
}
