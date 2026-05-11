export default function HighlightColumnTable({ data }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-base font-semibold text-gray-900">Highlight Column</p>
      </div>
      <div className="overflow-x-auto w-full">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="bg-gray-900 text-white text-xs uppercase tracking-wide px-4 py-3 text-left">Name</th>
              <th className="text-xs font-semibold uppercase tracking-wide text-gray-400 px-4 py-3 text-left">Email</th>
              <th className="text-xs font-semibold uppercase tracking-wide text-gray-400 px-4 py-3 text-left">Phone</th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id} className="border-b border-gray-50 last:border-0">
                <td className="bg-gray-900 text-white text-sm font-semibold px-4 py-3">{row.name}</td>
                <td className="text-sm text-gray-600 px-4 py-3">{row.email}</td>
                <td className="text-sm text-gray-600 px-4 py-3">{row.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
