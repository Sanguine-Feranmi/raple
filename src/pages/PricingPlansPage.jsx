import { useState } from 'react';
import PageHeader from '../components/ui/PageHeader';
import PricingCard from '../components/pricing/PricingCard';
import { plans } from '../data/pricingData';
import { useSettings } from '../context/SettingsContext';

export default function PricingPlansPage() {
  const [billing, setBilling] = useState('monthly');
  const { darkMode } = useSettings();

  return (
    <div>
      <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
        <PageHeader title="Pricing Plans" breadcrumb={['Home', 'Pages', 'Pricing Plans']} inline />
        <div className={`flex items-center gap-3 text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
          <span className={billing === 'monthly' ? (darkMode ? 'text-white' : 'text-gray-900') : (darkMode ? 'text-slate-500' : 'text-gray-400')}>Monthly</span>
          <button
            onClick={() => setBilling(b => b === 'monthly' ? 'yearly' : 'monthly')}
            className="relative w-11 h-6 bg-blue-500 rounded-full transition-colors"
          >
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow-sm ${billing === 'yearly' ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
          <span className={billing === 'yearly' ? (darkMode ? 'text-white' : 'text-gray-900') : (darkMode ? 'text-slate-500' : 'text-gray-400')}>Yearly</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map(plan => <PricingCard key={plan.id} plan={plan} billing={billing} />)}
      </div>
    </div>
  );
}
