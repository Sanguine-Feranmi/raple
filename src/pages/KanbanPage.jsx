import { KanbanProvider, useKanban } from '../context/KanbanContext';
import KanbanHeader from '../components/kanban/KanbanHeader';
import KanbanBoard from '../components/kanban/KanbanBoard';
import CardDetailModal from '../components/kanban/modals/CardDetailModal';
import CreateCardModal from '../components/kanban/modals/CreateCardModal';
import CreateColumnModal from '../components/kanban/modals/CreateColumnModal';

function KanbanShell() {
  const { selectedCard, showCreateCard, showCreateColumn } = useKanban();

  return (
    <div className="h-full flex flex-col">
      <KanbanHeader />
      <div className="flex-1 overflow-x-auto p-1">
        <KanbanBoard />
      </div>

      {selectedCard     && <CardDetailModal />}
      {showCreateCard   && <CreateCardModal />}
      {showCreateColumn && <CreateColumnModal />}
    </div>
  );
}

export default function KanbanPage() {
  return (
    <KanbanProvider>
      <KanbanShell />
    </KanbanProvider>
  );
}
