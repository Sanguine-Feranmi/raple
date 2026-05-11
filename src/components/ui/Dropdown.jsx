import { ChevronDown } from 'lucide-react';

export default function Dropdown({ label }) {
  return (
    <button className="flex items-center gap-1 text-sm text-gray-500 border border-gray-200 rounded-lg px-3 py-1 hover:border-blue-300 hover:text-blue-500 transition-colors">
      {label} <ChevronDown size={14} />
    </button>
  );
}
