import PageHeader from '../components/ui/PageHeader';
import { faqs } from '../data/faqData';
import { useSettings } from '../context/SettingsContext';

export default function FAQsPage() {
  const { darkMode } = useSettings();
  return (
    <div>
      <PageHeader title="FAQs" breadcrumb={['Home', 'Pages', 'FAQs']} />

      <div className="text-center mb-10">
        <h1 className={`text-3xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Frequently Asked Questions</h1>
        <p className={`text-sm max-w-lg mx-auto leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
          Nam nec ante et elit pulvinar placerat. Praesent lacinia purus in dui convallis placerat. Cras euismod a nisi ut elementum.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {faqs.map(faq => (
          <div key={faq.id} className={`border shadow-sm rounded-xl p-6 flex items-start gap-4 hover:shadow-md transition-shadow ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-blue-900/40' : 'bg-blue-50'}`}>
              <faq.IconComponent size={22} className="text-blue-400" />
            </div>
            <div>
              <h3 className={`text-base font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{faq.question}</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
