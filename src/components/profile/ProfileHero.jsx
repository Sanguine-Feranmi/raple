import { useAuth }      from '../../context/AuthContext';
import { useSettings }  from '../../context/SettingsContext';
import { profileUser }  from '../../data/profileData';

export default function ProfileHero() {
  const { user }   = useAuth();
  const { darkMode } = useSettings();
  const name       = user?.name ?? profileUser.name;
  const { title, avatar, stats } = profileUser;

  return (
    <div className={`rounded-xl border shadow-sm overflow-hidden mb-4 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <div className="h-44 bg-gradient-to-r from-orange-400 via-red-500 to-blue-900 relative">
        <div className="absolute -bottom-12 left-6">
          <img src={avatar} alt={name}
            className={`w-24 h-24 rounded-full border-4 shadow-md object-cover bg-amber-100 ${darkMode ? 'border-slate-800' : 'border-white'}`}
            onError={e => { e.target.style.display = 'none'; }} />
        </div>
      </div>

      <div className="pt-14 pb-5 px-6 flex items-end justify-between flex-wrap gap-4">
        <div>
          <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{name}</h2>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{title}</p>
        </div>
        <div className="flex items-center gap-8">
          {stats.map((stat, i) => (
            <div key={i} className={`text-center ${i > 0 ? `border-l pl-8 ${darkMode ? 'border-slate-700' : 'border-gray-200'}` : ''}`}>
              <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
              <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
