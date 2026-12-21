import { useBoardStore } from '@/stores/board.store';
import { useState } from 'react';
import { Board } from '@/types/board.type';
import { Column } from '@/types/column.type';
import useBoards from './use-boards';
import useColumns from './use-columns';

export default function useEmptyColumn() {
  const { data: boards } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const selectedBoard = boards?.find(({ id }) => id === selectedBoardId);
  const { data: columns } = useColumns(selectedBoard?.id || 0);
  const [boardToEdit, setBoardToEdit] = useState<Board | null>(null);
  const [columnsToEdit, setColumnsToEdit] = useState<Column[] | null>(null);

  const handleOpenEditBoardModal = () => {
    if (!selectedBoard || !columns) return;
    setBoardToEdit(selectedBoard);
    setColumnsToEdit(columns);
  };
  const handleCloseEditBoardModal = () => {
    setBoardToEdit(null);
    setColumnsToEdit(null);
  };

  return {
    boardToEdit,
    columnsToEdit,
    handleOpenEditBoardModal,
    handleCloseEditBoardModal,
  };
}
