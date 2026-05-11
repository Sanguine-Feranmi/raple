import { TrendingUp, TrendingDown } from 'lucide-react';
import PageHeader          from '../../components/ui/PageHeader';
import UserOverviewChart   from '../../components/UserOverviewChart';
import MostVisitedPage     from '../../components/MostVisitedPage';
import BrowserOverview     from '../../components/BrowserOverview';
import UserLocation        from '../../components/UserLocation';
import DevicesOverview     from '../../components/DevicesOverview';
import SocialMediaTraffic  from '../../components/SocialMediaTraffic';
import CalendarWidget      from '../../components/CalendarWidget';
import OperatingSystem     from '../../components/OperatingSystem';
import SubscriptionCard    from '../../components/billing/SubscriptionCard';
import NextInvoiceCard     from '../../components/billing/NextInvoiceCard';
import PlanBenefitsCard    from '../../components/billing/PlanBenefitsCard';
import { PhotoUploadCard, BannerUploadCard } from '../../components/settings/PhotoUploadCard';
import BasicInfoCard       from '../../components/settings/BasicInfoCard';
import ProfileHero         from '../../components/profile/ProfileHero';
import PaymentMethodSection from '../../components/billing/PaymentMethodSection';
import PaymentHistoryTable from '../../components/billing/PaymentHistoryTable';
import InvoiceTable        from '../../components/invoice/InvoiceTable';
import { statCards }       from '../../data/mockData';
import { paymentHistory }  from '../../data/billingData';
import { invoiceData }     from '../../data/invoiceData';

function CompactStatRow({ title, value, trend, trendDir, chartColor, icon: Icon }) {
  const Up = trendDir === 'up';
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
        <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: chartColor }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 uppercase tracking-wide truncate">{title}</p>
        <p className="text-lg font-bold text-gray-900">{value}</p>
      </div>
      <span className={`text-xs font-semibold flex items-center gap-0.5 ${Up ? 'text-emerald-500' : 'text-red-500'}`}>
        {Up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        {trend}
      </span>
    </div>
  );
}

export default function WidgetsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Widgets" breadcrumb={['Home', 'Components', 'Widgets']} />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map(c => (
          <div key={c.title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{c.title}</p>
              <span className={`text-xs font-semibold flex items-center gap-1 ${c.trendDir === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
                {c.trendDir === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {c.trend}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mt-1">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map(c => (
          <CompactStatRow key={c.title} title={c.title} value={c.value} trend={c.trend} trendDir={c.trendDir} chartColor={c.chartColor} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2"><UserOverviewChart /></div>
        <MostVisitedPage />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <BrowserOverview />
        <UserLocation />
        <DevicesOverview />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SocialMediaTraffic />
        <CalendarWidget />
        <OperatingSystem />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <SubscriptionCard />
        <NextInvoiceCard />
        <PlanBenefitsCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <PhotoUploadCard />
        <BannerUploadCard />
        <BasicInfoCard />
      </div>

      <ProfileHero />

      <PaymentMethodSection onAddCard={() => {}} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-base font-semibold text-gray-900">Payment History</p>
          </div>
          <PaymentHistoryTable rows={paymentHistory} />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-base font-semibold text-gray-900">Invoices</p>
          </div>
          <InvoiceTable invoices={invoiceData.slice(0, 5)} onNavigate={() => {}} />
        </div>
      </div>
    </div>
  );
}
