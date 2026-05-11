import { Clock } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { activityFeed } from '../../data/profileData';

function TaskCard({ card, darkMode }) {
  return (
    <div className={`border rounded-xl p-4 ${darkMode ? 'bg-red-900/20 border-red-800/40' : 'bg-red-50 border-red-100'}`}>
      <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${darkMode ? 'bg-red-900/40 text-red-400' : 'bg-red-100 text-red-500'}`}>
        {card.label}
      </span>
      <p className={`text-sm font-semibold mt-2 mb-2 ${darkMode ? 'text-slate-200' : 'text-gray-900'}`}>{card.title}</p>
      {card.time && (
        <div className={`flex items-center gap-1 text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>
          <Clock size={11} /> {card.time}
        </div>
      )}
      {card.members?.length > 0 && (
        <div className="flex items-center mt-2">
          {card.members.map((src, i) => (
            <img key={i} src={src} alt="" className={`w-6 h-6 rounded-full border-2 -ml-1.5 first:ml-0 object-cover ${darkMode ? 'border-slate-800' : 'border-white'}`}
              onError={e => { e.target.style.display = 'none'; }} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProfileActivity() {
  const { darkMode } = useSettings();
  return (
    <div className={`rounded-xl border shadow-sm p-5 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Activity</h3>
      <div className="space-y-5">
        {activityFeed.map(item => (
          <div key={item.id}>
            <div className="flex items-start gap-3 mb-2">
              <img src={item.avatar} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                onError={e => { e.target.style.display = 'none'; }} />
              <div>
                <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{item.text}</p>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{item.time}</p>
                {item.meta && <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{item.meta}</p>}
              </div>
            </div>
            {item.taskCards?.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 ml-12">
                {item.taskCards.map((card, i) => <TaskCard key={i} card={card} darkMode={darkMode} />)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
