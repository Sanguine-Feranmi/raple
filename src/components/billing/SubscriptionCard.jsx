import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/routes';

export default function SubscriptionCard() {
  const navigate = useNavigate();
  return (
    <div className="bg-gray-900 text-white rounded-xl p-6 flex flex-col justify-between min-h-[180px]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Current Plan</p>
        <p className="text-3xl font-bold text-white mb-1">🚀 Premium</p>
        <p className="text-sm text-gray-400">
          Member since <span className="text-white font-semibold">Jan 2020</span>
        </p>
      </div>
      <button
        type="button"
        onClick={() => navigate(ROUTES.PRICING)}
        className="mt-4 bg-yellow-400 text-gray-900 font-semibold rounded-lg px-4 py-2 text-sm hover:bg-yellow-300 transition-colors w-fit"
      >
        Upgrade Plans
      </button>
    </div>
  );
}
