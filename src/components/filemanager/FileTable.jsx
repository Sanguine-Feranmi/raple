import { useState } from 'react';
import FileTableRow from './FileTableRow';

export default function FileTable({ files }) {
  const [rows, setRows] = useState(files);

  const toggleStar = (id) =>
    setRows(prev => prev.map(f => f.id === id ? { ...f, starred: !f.starred } : f));

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-4 py-3 w-10" />
              <th className="px-4 py-3 w-8" />
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">Name</th>
              <th className="px-4 py-3 w-8" />
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400 w-32">Type</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400 w-24">Size</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400 w-48">Date Added</th>
              <th className="px-4 py-3 w-8" />
            </tr>
          </thead>
          <tbody>
            {rows.map(file => (
              <FileTableRow key={file.id} file={file} onToggleStar={toggleStar} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
