import { ChangeEvent, SubmitEvent, useEffect, useRef, useState } from 'react';
import { createBoardSchema } from '../../shared/schemas/create-board.schema';
import useUpdateBoard from './use-update-board';
import { Board } from '@/types/board.type';

export default function useEditBoardModal(
  handleCloseEditBoardModal: () => void,
  selectedBoard: Board,
) {
  const { mutate, isPending } = useUpdateBoard();
  const [boardName, setBoardName] = useState(selectedBoard.name);
  const [boardNameError, setBoardNameError] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationResult = createBoardSchema.safeParse({ name: boardName });
    if (!validationResult.success) {
      const errorMessage = validationResult.error.issues[0].message;
      setBoardNameError(errorMessage);
      return;
    }
    if (!selectedBoard.id) return;
    mutate(
      {
        boardId: selectedBoard.id,
        boardName: validationResult.data.name,
      },
      {
        onSuccess: () => {
          setBoardNameError('');
          handleCloseEditBoardModal();
        },
      },
    );
  };
  const handleBoardNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardNameError('');
    setBoardName(e.target.value);
  };
  const handleClose = () => {
    setBoardNameError('');
    handleCloseEditBoardModal();
  };

  return {
    handleBoardNameChange,
    handleClose,
    handleSubmit,
    boardName,
    boardNameError,
    isPending,
    dialogRef,
  };
}
