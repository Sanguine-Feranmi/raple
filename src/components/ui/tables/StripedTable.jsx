import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function StripedTable({ data }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-base font-semibold text-gray-900">Striped Table</p>
      </div>
      <div className="overflow-x-auto w-full">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {['Social Media', 'Username', 'Visitors', 'Followers', 'Trend'].map(h => (
                <th key={h} className="text-xs font-semibold uppercase tracking-wide text-gray-400 px-5 py-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={row.platform} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                      style={{ backgroundColor: row.color }}>
                      {row.platform[0]}
                    </span>
                    <span className="text-sm font-semibold text-gray-800">{row.platform}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-gray-500">{row.username}</td>
                <td className="px-5 py-3 text-sm font-medium text-gray-700">{row.visitors.toLocaleString()}</td>
                <td className="px-5 py-3 text-sm font-medium text-gray-700">{row.followers.toLocaleString()}</td>
                <td className="px-5 py-3">
                  <ResponsiveContainer width={80} height={32}>
                    <LineChart data={row.trend.map((v, i) => ({ i, v }))}>
                      <Line type="monotone" dataKey="v" stroke="#3B82F6" strokeWidth={1.5} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
