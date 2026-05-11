import { useState } from 'react';
import ToggleSwitch from '../ui/forms/ToggleSwitch';
import { useSettings } from '../../context/SettingsContext';

const defaults = [
  { id: 'balance',     label: 'Show my balance',              checked: true  },
  { id: 'kanban',      label: 'Show total Kanban Board card',  checked: true  },
  { id: 'calTask',     label: 'Show total Calendar task',      checked: false },
  { id: 'calEvents',   label: 'Show total Calendar events',    checked: true  },
  { id: 'privateInfo', label: 'Show private information',      checked: true  },
  { id: 'contactInfo', label: 'Contact information',           checked: false },
  { id: 'socialMedia', label: 'Social media link',             checked: false },
];

export default function AdvanceSettingCard() {
  const { darkMode } = useSettings();
  const [settings, setSettings] = useState(defaults);
  const [saved,    setSaved]    = useState(false);

  const toggle = (id, val) => setSettings(prev => prev.map(s => s.id === id ? { ...s, checked: val } : s));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Advance Setting</h3>
      <div className="space-y-3">
        {settings.map(({ id, label, checked }) => (
          <ToggleSwitch key={id} checked={checked} label={label} onChange={v => toggle(id, v)} />
        ))}
      </div>
      <button type="button" onClick={handleSave}
        className={`mt-4 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${saved ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
        {saved ? 'Saved!' : 'Save Changes'}
      </button>
    </div>
  );
}
