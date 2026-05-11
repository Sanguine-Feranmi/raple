import { Upload, Share2, Clock, Star, Trash2, ChevronDown, Box, Globe, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { storageUsed, storageTotal } from '../../data/fileManagerData';
import { ROUTES } from '../../utils/routes';

const navItems = [
  { id: 'myFiles', icon: ChevronDown, label: 'All Files' },
  { id: 'shared',  icon: Share2,      label: 'Shared File' },
  { id: 'recent',  icon: Clock,       label: 'Recent File' },
  { id: 'starred', icon: Star,        label: 'Starred' },
  { id: 'deleted', icon: Trash2,      label: 'Deleted File' },
];

const connectedApps = [
  { icon: Box,          label: 'Figma',  color: '#F24E1E' },
  { icon: Globe,        label: 'Chrome', color: '#4285F4' },
  { icon: MessageSquare,label: 'Slack',  color: '#4A154B' },
];

const pct = Math.round((storageUsed / storageTotal) * 100);

export default function FileManagerSidebar({ activeView, onViewChange, onUpload }) {
  const navigate = useNavigate();
  return (
    <div className="w-64 flex-shrink-0 bg-white border-r border-gray-100 flex flex-col h-full overflow-y-auto">
      <div className="p-4 space-y-4">

        {/* Upload button */}
        <button
          onClick={onUpload}
          className="bg-blue-500 text-white rounded-xl px-4 py-2.5 w-full font-medium text-sm flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors"
        >
          <Upload size={16} /> Upload File
        </button>

        {/* All Files button — sets view to myFiles */}
        <button
          type="button"
          onClick={() => onViewChange('myFiles')}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex items-center justify-between w-full text-gray-700 hover:bg-gray-50 transition-colors"
        >
          All Files <ChevronDown size={14} className="text-gray-400" />
        </button>

        {/* Nav items */}
        <nav className="space-y-0.5">
          {navItems.slice(1).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onViewChange(id)}
              className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm transition-colors ${
                activeView === id ? 'text-blue-500 bg-blue-50' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </nav>

        {/* Connected Apps */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Connected Apps</p>
          {connectedApps.map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors">
              <Icon size={15} style={{ color }} /> {label}
            </div>
          ))}
        </div>

        {/* Storage */}
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{storageUsed} GB used</span>
            <span>{storageTotal} GB</span>
          </div>
          <div className="bg-gray-200 rounded-full h-1.5 w-full">
            <div className="bg-blue-500 rounded-full h-1.5" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">{storageUsed} GB of {storageTotal} GB used</p>
        </div>

        {/* Upgrade banner */}
        <div className="bg-yellow-400 rounded-xl p-4 text-center">
          <p className="font-bold text-gray-900 text-sm">Need more storage?</p>
          <p className="font-black text-gray-900 text-lg">Upgrade Now</p>
          <button
            type="button"
            onClick={() => navigate(ROUTES.PRICING)}
            className="mt-2 bg-white text-gray-900 rounded-full px-4 py-1.5 text-xs font-semibold hover:bg-gray-100 transition-colors"
          >
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  );
}
