import { Plus } from 'lucide-react';
import { useKanban } from '../../context/KanbanContext';

export default function AddNewColumn() {
  const { setShowCreateColumn } = useKanban();

  return (
    <div className="w-48 flex-shrink-0 flex items-start pt-1">
      <button
        onClick={() => setShowCreateColumn(true)}
        className="flex items-center gap-1.5 text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors"
      >
        <Plus size={16} />
        Add New Column
      </button>
    </div>
  );
}
