import { ChevronRight, Share2, Plus } from 'lucide-react';
import { useKanban } from '../../context/KanbanContext';

export default function KanbanHeader() {
  const { setShowCreateCard } = useKanban();

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">Kanban Board</h1>
        <nav className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
          <span>Home</span>
          <ChevronRight size={12} />
          <span>Apps</span>
          <ChevronRight size={12} />
          <span className="text-gray-600">Kanban Board</span>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: 'Raple Kanban Board', url: window.location.href });
            } else {
              navigator.clipboard.writeText(window.location.href);
            }
          }}
          className="hidden sm:flex px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors items-center gap-2"
        >
          <Share2 size={15} />
          Share Board
        </button>
        <button
          onClick={() => setShowCreateCard(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-1.5"
        >
          <Plus size={15} />
          Create Now
        </button>
      </div>
    </div>
  );
}
