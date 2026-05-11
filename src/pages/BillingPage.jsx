import { useState } from 'react';
import PageHeader from '../components/ui/PageHeader';
import SubscriptionCard from '../components/billing/SubscriptionCard';
import NextInvoiceCard from '../components/billing/NextInvoiceCard';
import PlanBenefitsCard from '../components/billing/PlanBenefitsCard';
import PaymentMethodSection from '../components/billing/PaymentMethodSection';
import PaymentHistoryTable from '../components/billing/PaymentHistoryTable';
import AddCardModal from '../components/billing/modals/AddCardModal';
import { paymentHistory } from '../data/billingData';
import { useSettings } from '../context/SettingsContext';

export default function BillingPage() {
  const [showAddCard, setShowAddCard] = useState(false);
  const { darkMode } = useSettings();

  return (
    <div className="space-y-4">
      <PageHeader title="Billing" breadcrumb={['Home', 'Pages', 'Billing']} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SubscriptionCard />
        <NextInvoiceCard />
        <PlanBenefitsCard />
      </div>

      <PaymentMethodSection onAddCard={() => setShowAddCard(true)} />

      <div className={`rounded-xl border shadow-sm overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
        <div className={`px-5 py-4 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
          <h2 className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Payment History</h2>
        </div>
        <PaymentHistoryTable rows={paymentHistory} />
      </div>

      {showAddCard && <AddCardModal onClose={() => setShowAddCard(false)} />}
    </div>
  );
}
