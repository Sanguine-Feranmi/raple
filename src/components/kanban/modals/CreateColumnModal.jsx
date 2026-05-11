import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useKanban } from '../../../context/KanbanContext';
import ModalOverlay from '../../ui/ModalOverlay';

export default function CreateColumnModal() {
  const { setShowCreateColumn, addColumn } = useKanban();
  const [title, setTitle] = useState('');

  const handleCreate = () => {
    addColumn(title);
    setShowCreateColumn(false);
  };

  return (
    <ModalOverlay onClose={() => setShowCreateColumn(false)}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Create New Column</h2>
          <button onClick={() => setShowCreateColumn(false)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        <div className="px-6 py-5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
          <input
            type="text"
            placeholder="Add column title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            autoFocus
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <button onClick={() => setShowCreateColumn(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={handleCreate} className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2">
            Create Column <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
}
