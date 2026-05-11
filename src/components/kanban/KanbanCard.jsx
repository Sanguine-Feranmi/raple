import { Clock, MoreHorizontal, MessageCircle, Paperclip } from 'lucide-react';
import { useKanban } from '../../context/KanbanContext';

const priorityStyles = {
  'High Priority':   'bg-red-100 text-red-500',
  'Medium Priority': 'bg-blue-100 text-blue-500',
  'Low Priority':    'bg-green-100 text-green-600',
};

export function PriorityBadge({ priority }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${priorityStyles[priority] ?? ''}`}>
      {priority}
    </span>
  );
}

export function LabelBadge({ label }) {
  return (
    <span className="flex items-center gap-1 text-xs font-medium">
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: label.color }} />
      <span style={{ color: label.color }}>{label.name}</span>
    </span>
  );
}

export default function KanbanCard({ card }) {
  const { setSelectedCard } = useKanban();

  return (
    <div
      onClick={() => setSelectedCard(card)}
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer group"
    >
      {/* Top row: date + menu */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Clock size={12} />
          {card.date}
        </div>
        <button
          onClick={(e) => e.stopPropagation()}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-gray-100"
        >
          <MoreHorizontal size={14} className="text-gray-400" />
        </button>
      </div>

      {/* Cover image */}
      {card.image && (
        <img src={card.image} alt="" className="w-full h-36 object-cover rounded-lg mb-3" />
      )}

      {/* Priority + Label badges */}
      {(card.priority || card.label || card.labelBadges) && (
        <div className="flex items-center gap-2 flex-wrap mb-2">
          {card.priority    && <PriorityBadge priority={card.priority} />}
          {card.label       && <LabelBadge label={card.label} />}
          {card.labelBadges?.map((l, i) => <LabelBadge key={i} label={l} />)}
        </div>
      )}

      {/* Title */}
      {(card.cardTitle || card.title) && (
        <p className="text-sm font-semibold text-gray-800 leading-snug mb-3">
          {card.cardTitle || card.title}
        </p>
      )}

      {/* Footer: meta + avatars */}
      {(card.comments != null || card.attachments != null || card.members?.length > 0) && (
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3">
            {card.comments != null && (
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <MessageCircle size={13} /> {card.comments}
              </span>
            )}
            {card.attachments != null && (
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Paperclip size={13} /> {card.attachments}
              </span>
            )}
          </div>

          {card.members?.length > 0 && (
            <div className="flex items-center">
              {card.members.slice(0, 4).map((m) => (
                <img key={m.id} src={m.avatar} alt={m.name}
                  className="w-7 h-7 rounded-full border-2 border-white object-cover -ml-2 first:ml-0"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              ))}
              {card.overflowCount && (
                <div className="w-7 h-7 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white -ml-2">
                  {card.overflowCount}+
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
