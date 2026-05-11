import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

function PasswordField({ label, placeholder, value, onChange, darkMode }) {
  const [show, setShow] = useState(false);
  const inputCls = `w-full border rounded-lg px-3 py-2.5 pr-10 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${
    darkMode ? 'bg-slate-700 border-slate-600 text-slate-200 placeholder:text-slate-500' : 'bg-white border-gray-200 placeholder:text-gray-400'
  }`;
  return (
    <div>
      <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{label}</label>
      <div className="relative">
        <input type={show ? 'text' : 'password'} placeholder={placeholder} value={value} onChange={onChange} className={inputCls} />
        <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2">
          {show ? <EyeOff size={16} className={darkMode ? 'text-slate-400' : 'text-gray-400'} /> : <Eye size={16} className={darkMode ? 'text-slate-400' : 'text-gray-400'} />}
        </button>
      </div>
    </div>
  );
}

export default function ChangePasswordCard() {
  const { darkMode } = useSettings();
  const [current, setCurrent] = useState('');
  const [next,    setNext]    = useState('');
  const [confirm, setConfirm] = useState('');
  const [error,   setError]   = useState('');
  const [saved,   setSaved]   = useState(false);

  const handleSave = () => {
    setError('');
    if (!current)         { setError('Current password is required.'); return; }
    if (next.length < 6)  { setError('New password must be at least 6 characters.'); return; }
    if (next !== confirm)  { setError('Passwords do not match.'); return; }
    setSaved(true); setCurrent(''); setNext(''); setConfirm('');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Change Password</h3>
      <div className="space-y-3">
        <PasswordField label="Current Password" placeholder="Current password" value={current} onChange={e => { setCurrent(e.target.value); setError(''); }} darkMode={darkMode} />
        <PasswordField label="New Password"     placeholder="New password"     value={next}    onChange={e => { setNext(e.target.value);    setError(''); }} darkMode={darkMode} />
        <PasswordField label="Confirm Password" placeholder="Confirm password" value={confirm} onChange={e => { setConfirm(e.target.value); setError(''); }} darkMode={darkMode} />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
      <button type="button" onClick={handleSave}
        className={`mt-4 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${saved ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
        {saved ? 'Saved!' : 'Save Changes'}
      </button>
    </div>
  );
}
