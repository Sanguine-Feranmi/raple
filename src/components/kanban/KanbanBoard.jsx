import { useKanban } from '../../context/KanbanContext';
import KanbanColumn from './KanbanColumn';
import AddNewColumn from './AddNewColumn';

export default function KanbanBoard() {
  const { columns } = useKanban();

  return (
    <div className="flex gap-5 items-start min-w-max pb-4">
      {columns.map(col => (
        <KanbanColumn key={col.id} column={col} />
      ))}
      <AddNewColumn />
    </div>
  );
}
