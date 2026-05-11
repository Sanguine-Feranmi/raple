import { useState } from 'react';
import { MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';

const PAGE_SIZE = 5;

export default function ResponsiveTable({ data }) {
  const [page, setPage] = useState(1);
  const total = Math.ceil(data.length / PAGE_SIZE);
  const rows  = data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-base font-semibold text-gray-900">Responsive Table</p>
      </div>
      <div className="overflow-x-auto w-full">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-gray-100">
              {['User ID', 'Users', 'Email', 'Phone', 'Date of Birth', 'Location', 'Balance', ''].map(h => (
                <th key={h} className="text-xs font-semibold uppercase tracking-wide text-gray-400 px-5 py-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5 text-xs font-mono text-gray-500">{row.id}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <img src={row.avatar} alt={row.name}
                      className="w-7 h-7 rounded-full object-cover bg-gray-200 flex-shrink-0"
                      onError={e => { e.target.style.display = 'none'; }} />
                    <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">{row.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-500">{row.email}</td>
                <td className="px-5 py-3.5 text-sm text-gray-500 whitespace-nowrap">{row.phone}</td>
                <td className="px-5 py-3.5 text-sm text-gray-500 whitespace-nowrap">{row.dob}</td>
                <td className="px-5 py-3.5 text-sm text-gray-500 max-w-[160px] truncate">{row.location}</td>
                <td className="px-5 py-3.5 text-sm font-semibold text-gray-900">{row.balance}</td>
                <td className="px-5 py-3.5">
                  <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical size={14} className="text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
        <p className="text-xs text-gray-400">Page {page} of {total}</p>
        <div className="flex items-center gap-1">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 transition-colors">
            <ChevronLeft size={14} className="text-gray-500" />
          </button>
          {Array.from({ length: total }, (_, i) => i + 1).map(n => (
            <button key={n} onClick={() => setPage(n)}
              className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors
                ${page === n ? 'bg-blue-500 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
              {n}
            </button>
          ))}
          <button onClick={() => setPage(p => Math.min(total, p + 1))} disabled={page === total}
            className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 transition-colors">
            <ChevronRight size={14} className="text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
