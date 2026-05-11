import { CheckCircle2 } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const benefits = [
  'Upgraded profile',     'Multi-shot & video',
  'Creative portfolio',   'Sell goods',
  'Hire me/us button',    'Freelance job board',
  'Daily projects email', 'Team profile',
];

export default function PlanBenefitsCard() {
  const { darkMode } = useSettings();
  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <p className={`text-xs uppercase tracking-widest mb-1 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>Plan Benefits</p>
      <p className={`text-sm mb-4 ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>Everything included in your Premium plan.</p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-2">
        {benefits.map((b, i) => (
          <div key={i} className={`flex items-center gap-2 text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
            <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0" />
            {b}
          </div>
        ))}
      </div>
    </div>
  );
}
