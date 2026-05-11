import { Image, Video, Music, FileText, File } from 'lucide-react';
import { categories } from '../../data/fileManagerData';

const ICONS = { Image, Video, Music, FileText, File };

export default function FileCategoryGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      {categories.map(cat => {
        const Icon = ICONS[cat.icon] ?? File;
        return (
          <div key={cat.id} className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow cursor-pointer">
            <Icon size={32} className="text-blue-400" />
            <p className="text-sm font-medium text-gray-800">{cat.name}</p>
            <p className="text-xs text-gray-400">{cat.count}</p>
          </div>
        );
      })}
    </div>
  );
}
