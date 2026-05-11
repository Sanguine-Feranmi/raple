import { Zap, Lightbulb, Rocket, Handshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/routes';

const ICONS = { Zap, Lightbulb, Rocket, Handshake };

export default function PricingCard({ plan, billing }) {
  const Icon     = ICONS[plan.icon] ?? Zap;
  const price    = billing === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const dark     = plan.featured;
  const navigate = useNavigate();

  return (
    <div className={`rounded-2xl p-6 flex flex-col ${dark ? 'bg-gray-900 text-white' : 'bg-white border border-gray-100 shadow-sm'}`}>
      <div className="flex flex-col items-center text-center mb-2">
        <Icon size={40} className={`mb-3 ${dark ? 'text-yellow-400' : 'text-blue-400'}`} />
        <h3 className={`text-xl font-bold mb-1 ${dark ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
        <p className={`text-sm mb-4 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{plan.description}</p>
        <p className={`text-4xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>${price}</p>
        <p className={`text-sm uppercase tracking-wide mt-1 ${dark ? 'text-gray-400' : 'text-gray-400'}`}>
          per {billing === 'yearly' ? 'year' : 'month'}
        </p>
      </div>

      <button
        type="button"
        onClick={() => navigate(ROUTES.REGISTER)}
        className={`my-6 w-full flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
          dark
            ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300 font-semibold'
            : 'border border-blue-400 text-blue-500 hover:bg-blue-50'
        }`}
      >
        Get Started <ArrowRight size={14} />
      </button>

      <hr className={`mb-4 ${dark ? 'border-gray-700' : 'border-gray-100'}`} />

      <ul className="space-y-2">
        {plan.features.map((f, i) => (
          <li key={i} className={`flex items-center gap-2 text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
            <CheckCircle2 size={16} className={dark ? 'text-yellow-400 flex-shrink-0' : 'text-blue-500 flex-shrink-0'} />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
