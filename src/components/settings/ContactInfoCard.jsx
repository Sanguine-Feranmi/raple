import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { profileUser } from '../../data/profileData';

export default function ContactInfoCard() {
  const { darkMode } = useSettings();
  const [fields, setFields] = useState([
    { label: 'Phone',     type: 'tel',   key: 'phone',    value: profileUser.phone    },
    { label: 'Email',     type: 'email', key: 'email',    value: profileUser.email    },
    { label: 'Address',   type: 'text',  key: 'location', value: profileUser.location },
    { label: 'Portfolio', type: 'url',   key: 'portfolio',value: ''                   },
  ]);
  const [saved, setSaved] = useState(false);

  const inputCls = `w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${
    darkMode ? 'bg-slate-700 border-slate-600 text-slate-200 placeholder:text-slate-500' : 'bg-white border-gray-200 placeholder:text-gray-400'
  }`;

  const update = (key, val) => setFields(prev => prev.map(f => f.key === key ? { ...f, value: val } : f));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Contact Information</h3>
      <div className="space-y-3">
        {fields.map(({ label, type, key, value }) => (
          <div key={key}>
            <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{label}</label>
            <input type={type} value={value} onChange={e => update(key, e.target.value)} className={inputCls} />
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
