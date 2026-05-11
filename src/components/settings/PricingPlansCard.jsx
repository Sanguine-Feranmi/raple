import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { ROUTES } from '../../utils/routes';

export default function PricingPlansCard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { darkMode } = useSettings();
  const [confirming, setConfirming] = useState(false);

  const handleDeactivate = () => {
    if (!confirming) { setConfirming(true); return; }
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className={`border shadow-sm rounded-xl p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Pricing Plans</h3>

      <div className="mb-4">
        <p className="text-amber-500 font-bold text-sm flex items-center gap-1 mb-1">🚀 PREMIUM</p>
        <p className={`text-3xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>$49.99</p>
        <p className={`text-xs uppercase tracking-wide ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>per month</p>
      </div>

      <button type="button" onClick={() => navigate(ROUTES.PRICING)}
        className="bg-blue-500 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-600 transition-colors w-full mb-6">
        Upgrade Plan
      </button>

      <div className={`border-t pt-4 ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
        <p className={`text-xs mb-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
          {confirming ? 'Are you sure? This action cannot be undone. Click again to confirm.' : 'Once you deactivate your account, there is no going back. Please be certain.'}
        </p>
        <button type="button" onClick={handleDeactivate}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors w-full ${
            confirming ? 'bg-red-500 text-white hover:bg-red-600' : darkMode ? 'bg-red-900/30 text-red-400 border border-red-800 hover:bg-red-900/50' : 'bg-red-50 text-red-500 border border-red-200 hover:bg-red-100'
          }`}>
          {confirming ? 'Confirm Deactivation' : 'Deactivate Account'}
        </button>
        {confirming && (
          <button type="button" onClick={() => setConfirming(false)}
            className={`mt-2 w-full text-xs transition-colors ${darkMode ? 'text-slate-500 hover:text-slate-300' : 'text-gray-400 hover:text-gray-600'}`}>
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
