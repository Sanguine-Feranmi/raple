import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';

const SOCIALS = ['Facebook', 'Twitter', 'LinkedIn', 'Instagram'];

export default function SocialAccountCard() {
  const { darkMode } = useSettings();
  const [values, setValues] = useState(() => Object.fromEntries(SOCIALS.map(s => [s, ''])));
  const [saved, setSaved] = useState(false);

  const inputCls = `w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${
    darkMode ? 'bg-slate-700 border-slate-600 text-slate-200 placeholder:text-slate-500' : 'bg-white border-gray-200 placeholder:text-gray-400'
  }`;

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Social Accounts</h3>
      <div className="space-y-3">
        {SOCIALS.map(s => (
          <div key={s}>
            <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{s}</label>
            <input type="url" placeholder={`${s} profile URL`} value={values[s]}
              onChange={e => setValues(prev => ({ ...prev, [s]: e.target.value }))} className={inputCls} />
          </div>
        ))}
      </div>
      <button type="button" onClick={handleSave}
        className={`mt-4 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${saved ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
        {saved ? 'Saved!' : 'Save Changes'}
      </button>
    </div>
  );
}
