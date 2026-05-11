export default function HoverableTable({ data }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-base font-semibold text-gray-900">Hoverable Rows</p>
      </div>
      <div className="overflow-x-auto w-full">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {['User', 'Email', 'Phone'].map(h => (
                <th key={h} className="text-xs font-semibold uppercase tracking-wide text-gray-400 px-5 py-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id} className="border-b border-gray-50 last:border-0 hover:bg-blue-50 transition-colors cursor-pointer">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <img src={row.avatar} alt={row.name}
                      className="w-8 h-8 rounded-full object-cover bg-gray-200"
                      onError={e => { e.target.style.display = 'none'; }} />
                    <span className="text-sm font-semibold text-gray-800">{row.name}</span>
                  </div>
                </td>
                <td className={`px-5 py-3.5 text-sm ${row.highlightEmail ? 'font-bold text-blue-600' : 'text-blue-500'}`}>
                  {row.email}
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-600">{row.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
