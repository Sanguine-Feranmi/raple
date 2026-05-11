import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { profileUser } from '../../data/profileData';

export default function BasicInfoCard() {
  const { user } = useAuth();
  const { darkMode } = useSettings();
  const [name,  setName]  = useState(user?.name  ?? profileUser.name);
  const [title, setTitle] = useState(profileUser.title);
  const [bio,   setBio]   = useState(profileUser.bio);
  const [saved, setSaved] = useState(false);

  const inputCls = `w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 ${
    darkMode ? 'bg-slate-700 border-slate-600 text-slate-200 placeholder:text-slate-500' : 'bg-white border-gray-200 text-gray-900 placeholder:text-gray-400'
  }`;

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Basic Information</h3>
      <div className="space-y-3">
        <div>
          <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Full Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Job Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={`text-sm font-medium mb-1.5 block ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Biography</label>
          <textarea rows={3} value={bio} onChange={e => setBio(e.target.value)} className={`${inputCls} resize-none`} />
        </div>
      </div>
      <button type="button" onClick={handleSave}
        className={`mt-4 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${saved ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
        {saved ? 'Saved!' : 'Save Changes'}
      </button>
    </div>
  );
}
