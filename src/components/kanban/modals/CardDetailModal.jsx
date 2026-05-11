import { useState } from 'react';
import { X, Edit2, MoreHorizontal, MessageCircle, Paperclip, ArrowRight } from 'lucide-react';
import { useKanban } from '../../../context/KanbanContext';
import ModalOverlay from '../../ui/ModalOverlay';
import { PriorityBadge, LabelBadge } from '../KanbanCard';
import { cardDetailData } from '../../../data/kanbanData';

export default function CardDetailModal() {
  const { selectedCard, setSelectedCard } = useKanban();
  const [activeTab, setActiveTab] = useState('Comments');

  // Merge card data with rich detail data (fallback to cardDetailData for demo)
  const detail = { ...cardDetailData, ...selectedCard };

  return (
    <ModalOverlay onClose={() => setSelectedCard(null)}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">

        {/* Top action bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Edit2 size={16} className="text-gray-500" />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <MoreHorizontal size={16} className="text-gray-500" />
            </button>
          </div>
          <button onClick={() => setSelectedCard(null)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

          {/* Title + Priority */}
          <div className="flex items-start gap-3 flex-wrap">
            <h2 className="text-lg font-semibold text-gray-900 flex-1">{detail.title}</h2>
            {detail.priority && <PriorityBadge priority={detail.priority} />}
          </div>

          {/* Meta row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-gray-400 tracking-wide mb-1">LABEL</p>
              {detail.label && <LabelBadge label={detail.label} />}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-gray-400 tracking-wide mb-1">CREATED DATE</p>
              <p className="text-sm text-gray-700">{detail.createdDate}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-gray-400 tracking-wide mb-1">DUE DATE</p>
              <p className="text-sm text-gray-700">{detail.dueDate}</p>
            </div>
          </div>

          {/* Description */}
          {detail.description && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{detail.description}</p>
            </div>
          )}

          {/* Members */}
          {detail.members?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Members <span className="text-gray-400 font-normal">({String(detail.members.length).padStart(2, '0')})</span>
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">
                {detail.members.map(m => (
                  <div key={m.id} className="flex items-center gap-2">
                    <img src={m.avatar} alt={m.name}
                      className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{m.name}</p>
                      <p className="text-xs text-gray-400 truncate">{m.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tabs */}
          <div>
            <div className="flex items-center gap-6 border-b border-gray-100 mb-4">
              {['Comments', 'Attach File'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                    activeTab === tab
                      ? 'text-blue-500 border-blue-500'
                      : 'text-gray-500 border-transparent hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'Comments' && (
              <div className="space-y-4">
                {/* Post comment */}
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-2">Post Comments</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2.5">
                      <MessageCircle size={15} className="text-gray-400 flex-shrink-0" />
                      <input
                        type="text"
                        placeholder="Write down your questions and comments..."
                        className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
                      />
                    </div>
                    <button className="px-4 py-2.5 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center gap-2">
                      Post <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Latest comments */}
                {detail.comments?.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-3">Latest Comments</p>
                    <div className="space-y-4">
                      {detail.comments.map(c => (
                        <div key={c.id} className="flex items-start gap-3">
                          <img src={c.avatar} alt={c.author}
                            className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-0.5"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-gray-800">{c.author}</span>
                              <span className="text-xs text-gray-400">· {c.time}</span>
                            </div>
                            <p className="text-sm text-gray-600">
                              {c.text.split(/(@\w+)/g).map((part, i) =>
                                part.startsWith('@')
                                  ? <span key={i} className="text-blue-500 font-medium">{part}</span>
                                  : part
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Attach File' && (
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                <Paperclip size={24} className="text-gray-300 mb-2" />
                <p className="text-sm text-gray-400">Drop files here or click to upload</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ModalOverlay>
  );
}
