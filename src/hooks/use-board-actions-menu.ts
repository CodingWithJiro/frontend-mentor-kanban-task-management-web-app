import { useBoardStore } from '@/stores/board.store';
import { Board } from '@/types/board.type';
import { useState } from 'react';
import useBoards from './use-boards';
import { Column } from '@/types/column.type';
import useColumns from './use-columns';

export default function useBoardActionsMenu() {
  const { data: boards } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const selectedBoard = boards?.find(({ id }) => id === selectedBoardId);
  const { data: columns } = useColumns(selectedBoard?.id ?? 0);
  const [boardToDelete, setBoardToDelete] = useState<Board | null>(null);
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
  const handleOpenDeleteBoardModal = () => {
    if (!selectedBoard) return;
    setBoardToDelete(selectedBoard);
  };
  const handleCloseDeleteBoardModal = () => {
    setBoardToDelete(null);
  };

  return {
    handleOpenEditBoardModal,
    handleOpenDeleteBoardModal,
    handleCloseEditBoardModal,
    handleCloseDeleteBoardModal,
    boardToEdit,
    boardToDelete,
    columnsToEdit,
  };
}
