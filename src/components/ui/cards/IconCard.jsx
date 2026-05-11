import { Box, ArrowRight } from 'lucide-react';

export default function IconCard({ title = 'Card Title Here', body = 'Some quick example text to build on the card title and make up the bulk of the card\'s content.' }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 text-center">
      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
        <Box size={22} className="text-blue-400" />
      </div>
      <p className="text-base font-semibold text-gray-900 mb-3">{title}</p>
      <p className="text-sm text-gray-500 leading-relaxed mb-4">{body}</p>
      <button className="border border-blue-400 text-blue-500 rounded-full px-4 py-1.5 text-sm font-medium flex items-center gap-1.5 w-fit mx-auto hover:bg-blue-50 transition-colors">
        Read More <ArrowRight size={14} />
      </button>
    </div>
  );
}
