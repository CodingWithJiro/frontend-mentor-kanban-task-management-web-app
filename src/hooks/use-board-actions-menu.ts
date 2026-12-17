import { useBoardStore } from '@/stores/board.store';
import { Board } from '@/types/board.type';
import { useState } from 'react';
import useBoards from './use-boards';

export default function useBoardActionsMenu() {
  const { data: boards } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const selectedBoard = boards?.find(({ id }) => id === selectedBoardId);
  const [boardToDelete, setBoardToDelete] = useState<Board | null>(null);
  const [boardToEdit, setBoardToEdit] = useState<Board | null>(null);

  const handleOpenEditBoardModal = () => {
    if (!selectedBoard) return;
    setBoardToEdit(selectedBoard);
  };
  const handleCloseEditBoardModal = () => {
    setBoardToEdit(null);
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
  };
}
