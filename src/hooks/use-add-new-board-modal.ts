import { ChangeEvent, SubmitEvent, useState } from 'react';
import useCreateBoard from './use-create-board';
import { useBoardStore } from '@/stores/board.store';
import { createBoardSchema } from '../../shared/schemas/create-board.schema';

export default function useAddNewBoardModal(
  handleCloseAddNewBoardModal: () => void,
) {
  const { mutate, isPending } = useCreateBoard();
  const [boardName, setBoardName] = useState('');
  const [boardNameError, setBoardNameError] = useState('');
  const [createError, setCreateError] = useState('');
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationResult = createBoardSchema.safeParse({ name: boardName });
    if (!validationResult.success) {
      const errorMessage = validationResult.error.issues[0].message;
      setBoardNameError(errorMessage);
      return;
    }
    setCreateError('');
    mutate(validationResult.data.name, {
      onSuccess: (newBoard) => {
        setBoardName('');
        setBoardNameError('');
        setCreateError('');
        setSelectedBoardId(newBoard.id);
        handleCloseAddNewBoardModal();
      },
      onError: (error) => {
        setCreateError(error.message || 'Something went wrong.');
      },
    });
  };
  const handleBoardNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardNameError('');
    setCreateError('');
    setBoardName(e.target.value);
  };
  const handleClose = () => {
    setBoardName('');
    setBoardNameError('');
    setCreateError('');
    handleCloseAddNewBoardModal();
  };

  return {
    boardName,
    boardNameError,
    isPending,
    createError,
    handleBoardNameChange,
    handleSubmit,
    handleClose,
  };
}
