const TH = ({ children }) => (
  <th className="text-xs font-semibold uppercase tracking-wide text-gray-400 px-5 py-3 text-left border-b border-gray-100">{children}</th>
);

export default function BasicTable({ data }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-base font-semibold text-gray-900">Basic Table</p>
      </div>
      <div className="overflow-x-auto w-full">
        <table className="w-full">
          <thead>
            <tr><TH>#</TH><TH>Name</TH><TH>Phone</TH><TH>Date of Birth</TH></tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id} className="border-b border-gray-50 last:border-0">
                <td className="text-sm text-gray-700 px-5 py-3.5">{row.id}</td>
                <td className="text-sm text-gray-700 px-5 py-3.5">{row.name}</td>
                <td className="text-sm text-gray-700 px-5 py-3.5">{row.phone}</td>
                <td className="text-sm text-gray-700 px-5 py-3.5">{row.dob}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
