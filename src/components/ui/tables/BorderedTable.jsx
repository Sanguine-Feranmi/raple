export default function BorderedTable({ data }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-base font-semibold text-gray-900">Bordered Table</p>
      </div>
      <div className="overflow-x-auto w-full p-4">
        <table className="w-full border border-gray-200 border-collapse">
          <thead>
            <tr>
              {['#', 'Name', 'Phone', 'Date of Birth'].map(h => (
                <th key={h} className="text-xs font-semibold uppercase tracking-wide text-gray-400 px-4 py-3 text-left border border-gray-100">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id}>
                <td className="text-sm text-gray-700 px-4 py-3 border border-gray-100">{row.id}</td>
                <td className="text-sm text-gray-700 px-4 py-3 border border-gray-100">{row.name}</td>
                <td className="text-sm text-gray-700 px-4 py-3 border border-gray-100">{row.phone}</td>
                <td className="text-sm text-gray-700 px-4 py-3 border border-gray-100">{row.dob}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
