import { useState } from 'react';
import { X, ArrowRight, ChevronDown, Calendar } from 'lucide-react';
import { useKanban } from '../../../context/KanbanContext';
import ModalOverlay from '../../ui/ModalOverlay';
import { PriorityBadge } from '../KanbanCard';

const LABELS = [
  { name: 'Urgents',     color: '#EF4444' },
  { name: 'Work',        color: '#10B981' },
  { name: 'Personal',    color: '#3B82F6' },
  { name: 'Productivity',color: '#F59E0B' },
];

export default function CreateCardModal() {
  const { setShowCreateCard, addCard, activeColumnId } = useKanban();
  const [title, setTitle]           = useState('');
  const [priority, setPriority]     = useState('High Priority');
  const [labelIdx, setLabelIdx]     = useState(0);
  const [description, setDescription] = useState('');
  const [createdDate, setCreatedDate] = useState('15 Nov, 2021');
  const [dueDate, setDueDate]       = useState('');

  const handleCreate = () => {
    if (!title.trim()) return;
    addCard(activeColumnId, {
      date: createdDate,
      priority,
      label: LABELS[labelIdx],
      title,
      comments: null,
      attachments: null,
      members: [],
      image: null,
    });
    setShowCreateCard(false);
  };

  return (
    <ModalOverlay onClose={() => setShowCreateCard(false)}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Create New Card</h2>
          <button onClick={() => setShowCreateCard(false)} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
            <input
              type="text"
              placeholder="Add title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
            />
          </div>

          {/* Priority + Label */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Priority</label>
              <div className="relative">
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 bg-white appearance-none cursor-pointer"
                >
                  <option>High Priority</option>
                  <option>Medium Priority</option>
                  <option>Low Priority</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
              <div className="mt-1.5">
                <PriorityBadge priority={priority} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Label</label>
              <div className="relative">
                <select
                  value={labelIdx}
                  onChange={(e) => setLabelIdx(Number(e.target.value))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 bg-white appearance-none cursor-pointer pl-7"
                >
                  {LABELS.map((l, i) => <option key={l.name} value={i}>{l.name}</option>)}
                </select>
                <span
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full pointer-events-none"
                  style={{ backgroundColor: LABELS[labelIdx].color }}
                />
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
            <textarea
              rows={3}
              placeholder="Write something about your task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 resize-none"
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Created Date</label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
                <input
                  type="text"
                  value={createdDate}
                  onChange={(e) => setCreatedDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Due Date</label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400" />
                <input
                  type="text"
                  placeholder="DD / MM / YY"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Add Member */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Add Member</label>
            <input
              type="email"
              placeholder="Member email address"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <button onClick={() => setShowCreateCard(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={handleCreate} className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2">
            Create Now <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
}
