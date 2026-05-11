import { Mail, Phone, MapPin } from 'lucide-react';
import { useAuth }     from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { profileUser } from '../../data/profileData';

export default function ProfileInfo() {
  const { user }     = useAuth();
  const { darkMode } = useSettings();
  const data = {
    email:    user?.email ?? profileUser.email,
    phone:    profileUser.phone,
    location: profileUser.location,
  };
  const fields = [
    { icon: Mail,   label: 'Email Address', key: 'email'    },
    { icon: Phone,  label: 'Phone Number',  key: 'phone'    },
    { icon: MapPin, label: 'Location',      key: 'location' },
  ];

  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <p className={`text-xs font-semibold uppercase tracking-wide mb-3 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Contact Info</p>
      {fields.map(({ icon: Icon, label, key }) => (
        <div key={key} className={`flex items-start gap-3 py-3 border-b last:border-0 ${darkMode ? 'border-slate-700' : 'border-gray-50'}`}>
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-blue-900/40' : 'bg-blue-50'}`}>
            <Icon size={16} className="text-blue-500" />
          </div>
          <div>
            <p className={`text-[10px] font-semibold uppercase tracking-wide ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{label}</p>
            <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{data[key]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
