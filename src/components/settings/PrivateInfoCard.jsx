import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { profileUser } from '../../data/profileData';

export default function PrivateInfoCard() {
  const { darkMode } = useSettings();
  const detail = (key) => profileUser.details.find(d => d.label === key)?.value ?? '';
  const [fields, setFields] = useState([
    { label: 'Team',     key: 'team',     value: ''                },
    { label: 'Country',  key: 'country',  value: 'USA'             },
    { label: 'City',     key: 'city',     value: 'New York'        },
    { label: 'Language', key: 'language', value: detail('Language') },
  ]);
  const [dob,  setDob]  = useState(detail('Birthday'));
  const [saved, setSaved] = useState(false);

  const inputCls = `w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${
    darkMode ? 'bg-slate-700 border-slate-600 text-slate-200 placeholder:text-slate-500' : 'bg-white border-gray-200 placeholder:text-gray-400'
  }`;

  const update = (key, val) => setFields(prev => prev.map(f => f.key === key ? { ...f, value: val } : f));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Private Information</h3>
      <div className="space-y-3">
        {fields.map(({ label, key, value }) => (
          <div key={key}>
            <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{label}</label>
            <input type="text" value={value} onChange={e => update(key, e.target.value)} className={inputCls} />
          </div>
        ))}
        <div>
          <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Date of Birth</label>
          <div className="relative">
            <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
            <input type="text" value={dob} onChange={e => setDob(e.target.value)} placeholder="DD / MM / YYYY" className={`${inputCls} pl-9`} />
          </div>
        </div>
      </div>
      <button type="button" onClick={handleSave}
        className={`mt-4 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${saved ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
        {saved ? 'Saved!' : 'Save Changes'}
      </button>
    </div>
  );
}
