import { useBoardStore } from '@/stores/board.store';
import { useState } from 'react';
import { Board } from '@/types/board.type';
import useBoards from './use-boards';

export default function useEmptyColumn() {
  const { data: boards } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const selectedBoard = boards?.find(({ id }) => id === selectedBoardId);
  const [boardToEdit, setBoardToEdit] = useState<Board | null>(null);

  const handleOpenEditBoardModal = () => {
    if (!selectedBoard) return;
    setBoardToEdit(selectedBoard);
  };
  const handleCloseEditBoardModal = () => {
    setBoardToEdit(null);
  };

  return {
    boardToEdit,
    handleOpenEditBoardModal,
    handleCloseEditBoardModal,
  };
}
