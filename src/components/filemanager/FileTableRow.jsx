import { useState, useRef, useEffect } from 'react';
import { Folder, FileText, Star, Link2, MoreVertical, Download, Trash2, Eye } from 'lucide-react';

export default function FileTableRow({ file, onToggleStar }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors group">
      <td className="px-4 py-3 w-10">
        <input type="checkbox" className="accent-blue-500 w-4 h-4" />
      </td>
      <td className="px-4 py-3 w-8">
        <button type="button" onClick={() => onToggleStar(file.id)} className="p-0.5">
          <Star
            size={15}
            className={file.starred ? 'text-amber-400 fill-amber-400' : 'text-gray-300 group-hover:text-gray-400'}
          />
        </button>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          {file.isFolder
            ? <Folder   size={16} className="text-blue-400 flex-shrink-0" />
            : <FileText size={16} className="text-gray-400 flex-shrink-0" />}
          <span className="text-sm font-medium text-gray-800 truncate max-w-[240px]">{file.name}</span>
        </div>
      </td>
      <td className="px-4 py-3 w-8">
        {file.isShared && <Link2 size={14} className="text-gray-400" />}
      </td>
      <td className="px-4 py-3 w-32 text-sm text-gray-500">{file.type}</td>
      <td className="px-4 py-3 w-24 text-sm text-gray-500">{file.size}</td>
      <td className="px-4 py-3 w-48 text-sm text-gray-400">{file.date}</td>
      <td className="px-4 py-3 w-8 relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen(o => !o)}
          className="p-1 rounded hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100"
        >
          <MoreVertical size={14} className="text-gray-400" />
        </button>
        {menuOpen && (
          <div className="absolute right-4 top-8 bg-white rounded-xl shadow-lg border border-gray-100 py-1 w-36 z-10">
            <button type="button" onClick={() => setMenuOpen(false)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              <Eye size={14} /> Preview
            </button>
            <button type="button" onClick={() => setMenuOpen(false)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              <Download size={14} /> Download
            </button>
            <button type="button" onClick={() => setMenuOpen(false)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors">
              <Trash2 size={14} /> Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}
