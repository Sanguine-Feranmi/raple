import { useState } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

function UploadCard({ title, isAvatar }) {
  const [preview, setPreview] = useState(null);
  const { darkMode } = useSettings();

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className={`rounded-xl border shadow-sm p-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
      <h3 className={`text-base font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
      <div className={`flex items-center justify-center border border-dashed rounded-xl mb-4 overflow-hidden ${
        isAvatar ? 'h-28 w-28 rounded-full mx-auto' : 'h-28'
      } ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-gray-50 border-gray-200'}`}>
        {preview
          ? <img src={preview} alt="preview" className="w-full h-full object-cover" />
          : <Camera size={24} className={darkMode ? 'text-slate-500' : 'text-gray-300'} />}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <label className="border border-blue-500 text-blue-500 rounded-full px-4 py-2 text-sm font-medium hover:bg-blue-50 transition-colors flex items-center gap-2 cursor-pointer">
          <Camera size={14} /> Upload Photo
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </label>
        <button type="button" onClick={() => setPreview(null)}
          className="border border-red-300 text-red-400 rounded-full px-4 py-2 text-sm font-medium hover:bg-red-50 transition-colors flex items-center gap-2">
          <Trash2 size={14} /> Remove
        </button>
      </div>
      <p className={`text-xs mt-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Allowed JPG, GIF or PNG. Max size 800K</p>
    </div>
  );
}

export function PhotoUploadCard()  { return <UploadCard title="Profile Photo"  isAvatar={true}  />; }
export function BannerUploadCard() { return <UploadCard title="Profile Banner" isAvatar={false} />; }
