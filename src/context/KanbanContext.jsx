import { createContext, useContext, useState } from 'react';
import { initialColumns } from '../data/kanbanData';

const KanbanContext = createContext(null);

export function KanbanProvider({ children }) {
  const [columns, setColumns]               = useState(initialColumns);
  const [showCreateCard, setShowCreateCard] = useState(false);
  const [showCreateColumn, setShowCreateColumn] = useState(false);
  const [selectedCard, setSelectedCard]     = useState(null);
  const [activeColumnId, setActiveColumnId] = useState(null);

  const addColumn = (title) => {
    if (!title.trim()) return;
    setColumns(prev => [...prev, { id: Date.now(), title: title.toUpperCase(), cards: [] }]);
  };

  const addCard = (columnId, card) => {
    setColumns(prev => prev.map(col =>
      col.id === columnId
        ? { ...col, cards: [...col.cards, { ...card, id: Date.now() }] }
        : col
    ));
  };

  const moveCard = (cardId, fromColumnId, toColumnId) => {
    if (fromColumnId === toColumnId) return;
    let cardToMove;
    setColumns(prev => {
      const next = prev.map(col => {
        if (col.id === fromColumnId) {
          cardToMove = col.cards.find(c => c.id === cardId);
          return { ...col, cards: col.cards.filter(c => c.id !== cardId) };
        }
        return col;
      });
      return next.map(col =>
        col.id === toColumnId && cardToMove
          ? { ...col, cards: [...col.cards, cardToMove] }
          : col
      );
    });
  };

  return (
    <KanbanContext.Provider value={{
      columns, setColumns,
      showCreateCard, setShowCreateCard,
      showCreateColumn, setShowCreateColumn,
      selectedCard, setSelectedCard,
      activeColumnId, setActiveColumnId,
      addColumn, addCard, moveCard,
    }}>
      {children}
    </KanbanContext.Provider>
  );
}

export const useKanban = () => useContext(KanbanContext);
