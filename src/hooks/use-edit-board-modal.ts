import { ChangeEvent, SubmitEvent, useEffect, useRef, useState } from 'react';
import { createBoardSchema } from '../../shared/schemas/create-board.schema';
import { ColumnInput } from '@/types/column.type';
import useUpdateBoard from './use-update-board';
import { Board } from '@/types/board.type';

export default function useEditBoardModal(
  handleCloseEditBoardModal: () => void,
  selectedBoard: Board,
) {
  const { mutate, isPending } = useUpdateBoard();
  const [boardName, setBoardName] = useState(selectedBoard.name);
  const [boardNameError, setBoardNameError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [columns, setColumns] = useState<ColumnInput[]>([
    { id: crypto.randomUUID(), name: '', color: '#FFFFFF' },
  ]);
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
    const isSameBoardName = validationResult.data.name === selectedBoard.name;
    if (isSameBoardName) {
      setBoardNameError('');
      setSaveError('');
      handleCloseEditBoardModal();
      return;
    }
    setSaveError('');
    mutate(
      {
        boardId: selectedBoard.id,
        boardName: validationResult.data.name,
      },
      {
        onSuccess: () => {
          setBoardNameError('');
          setSaveError('');
          handleCloseEditBoardModal();
        },
        onError: (error) => {
          setSaveError(error.message || 'Something went wrong.');
        },
      },
    );
  };
  const handleBoardNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardNameError('');
    setSaveError('');
    setBoardName(e.target.value);
  };
  const handleClose = () => {
    setBoardNameError('');
    setSaveError('');
    handleCloseEditBoardModal();
  };
  const handleAddNewColumn = () => {
    setColumns((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: '', color: '#FFFFFF' },
    ]);
  };
  const handleColumnNameChange = (targetId: string, inputValue: string) => {
    setColumns((prev) =>
      prev.map((column) => {
        const isTargetColumn = column.id === targetId;
        return isTargetColumn ? { ...column, name: inputValue } : column;
      }),
    );
  };
  const handleColumnColorChange = (targetId: string, inputValue: string) => {
    setColumns((prev) =>
      prev.map((column) => {
        const isTargetColumn = column.id === targetId;
        return isTargetColumn ? { ...column, color: inputValue } : column;
      }),
    );
  };
  const handleRemoveColumn = (targetId: string) => {
    setColumns((prev) =>
      prev.filter((column) => {
        const isTargetColumn = column.id === targetId;
        return !isTargetColumn;
      }),
    );
  };

  return {
    handleBoardNameChange,
    handleClose,
    handleSubmit,
    handleAddNewColumn,
    handleColumnNameChange,
    handleColumnColorChange,
    handleRemoveColumn,
    boardName,
    boardNameError,
    isPending,
    dialogRef,
    saveError,
    columns,
  };
}
