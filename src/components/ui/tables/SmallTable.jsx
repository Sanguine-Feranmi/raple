import { MoreVertical } from 'lucide-react';

export default function SmallTable({ data }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-base font-semibold text-gray-900">Small Table</p>
      </div>
      <div className="overflow-x-auto w-full">
        <table className="w-full">
          <tbody>
            {data.map(row => (
              <tr key={row.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-2.5 text-sm text-gray-700">{row.name}</td>
                <td className="px-4 py-2.5 text-sm text-gray-500">{row.email}</td>
                <td className="px-4 py-2.5 text-sm text-gray-500">{row.phone}</td>
                <td className="px-4 py-2.5 text-right">
                  <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                    <MoreVertical size={14} className="text-gray-300" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
