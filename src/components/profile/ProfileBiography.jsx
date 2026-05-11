import { Link2, Globe, AtSign, Send } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { profileUser } from '../../data/profileData';

const SOCIAL_ICONS = { Facebook: Link2, LinkedIn: Globe, Twitter: AtSign, Instagram: Send };

export default function ProfileBiography() {
  const { darkMode } = useSettings();
  const { bio, details, socials } = profileUser;
  const urls = { Facebook: 'https://facebook.com', LinkedIn: 'https://linkedin.com', Twitter: 'https://twitter.com', Instagram: 'https://instagram.com' };

  return (
    <div className={`rounded-xl border shadow-sm p-5 space-y-4 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div>
        <h3 className={`text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>About Me</h3>
        <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>{bio}</p>
      </div>

      <div className="space-y-2">
        {details.map(({ label, value }) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`text-sm w-28 flex-shrink-0 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{label}</span>
            <span className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>{value}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-1">
        {socials.map(({ name, color }) => {
          const Icon = SOCIAL_ICONS[name];
          return Icon ? (
            <button key={name} type="button"
              onClick={() => window.open(urls[name], '_blank', 'noopener,noreferrer')}
              className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity"
              style={{ backgroundColor: color }} title={name}>
              <Icon size={14} />
            </button>
          ) : null;
        })}
      </div>
    </div>
  );
}
