import { ChangeEvent, SubmitEvent, useEffect, useRef, useState } from 'react';
import { createBoardSchema } from '../../shared/schemas/create-board.schema';
import { Column, ColumnInput } from '@/types/column.type';
import useUpdateBoard from './use-update-board';
import { Board } from '@/types/board.type';

export default function useEditBoardModal(
  handleCloseEditBoardModal: () => void,
  selectedBoard: Board,
  columns: Column[],
) {
  const { mutate, isPending } = useUpdateBoard();
  const [boardName, setBoardName] = useState(selectedBoard.name);
  const [boardNameError, setBoardNameError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [columnInputs, setColumnInputs] = useState<ColumnInput[]>(() => {
    const isEmptyColumn = columns.length === 0;
    if (isEmptyColumn) {
      const starterColumn = [
        {
          clientId: crypto.randomUUID(),
          name: '',
          color: '#FFFFFF',
        },
      ];
      return starterColumn;
    }
    return columns.map(({ id, name, color }) => ({
      clientId: crypto.randomUUID(),
      id,
      name,
      color,
    }));
  });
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
    setColumnInputs((prev) => {
      return [
        ...prev,
        {
          clientId: crypto.randomUUID(),
          name: '',
          color: '#FFFFFF',
        },
      ];
    });
  };
  const handleColumnNameChange = (targetId: string, inputValue: string) => {
    setColumnInputs((prev) => {
      return prev.map((column) => {
        const isTargetColumn = column.clientId === targetId;
        return isTargetColumn ? { ...column, name: inputValue } : column;
      });
    });
  };
  const handleColumnColorChange = (targetId: string, inputValue: string) => {
    setColumnInputs((prev) => {
      return prev.map((column) => {
        const isTargetColumn = column.clientId === targetId;
        return isTargetColumn ? { ...column, color: inputValue } : column;
      });
    });
  };
  const handleRemoveColumn = (targetId: string) => {
    setColumnInputs((prev) => {
      return prev.filter((column) => {
        const isTargetColumn = column.clientId === targetId;
        return !isTargetColumn;
      });
    });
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
    columnInputs,
  };
}
