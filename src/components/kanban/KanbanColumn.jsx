import { Plus, MoreHorizontal } from 'lucide-react';
import { useKanban } from '../../context/KanbanContext';
import KanbanCard from './KanbanCard';

export default function KanbanColumn({ column }) {
  const { setActiveColumnId, setShowCreateCard } = useKanban();

  return (
    <div className="w-80 flex-shrink-0 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
          {column.title}
        </span>
        <button className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
          <MoreHorizontal size={16} className="text-gray-400 hover:text-gray-600" />
        </button>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-3">
        {column.cards.map(card => (
          <KanbanCard key={card.id} card={card} />
        ))}
      </div>

      {/* Add New Card */}
      <button
        onClick={() => { setActiveColumnId(column.id); setShowCreateCard(true); }}
        className="w-full py-2.5 bg-blue-50 border border-dashed border-blue-200 rounded-xl text-sm font-medium text-blue-500 hover:bg-blue-100 transition-colors flex items-center justify-center gap-1.5 mt-1"
      >
        <Plus size={15} />
        Add New Card
      </button>
    </div>
  );
}
