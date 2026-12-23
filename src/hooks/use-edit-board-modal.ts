import { ChangeEvent, SubmitEvent, useEffect, useRef, useState } from 'react';
import { updateBoardWithColumnsSchema } from '../../shared/schemas/update-board-with-columns.schema';
import { Column, ColumnInput } from '@/types/column.type';
import { Board } from '@/types/board.type';
import useUpdateBoardWithColumns from './use-update-board-with-columns';

export default function useEditBoardModal(
  handleCloseEditBoardModal: () => void,
  selectedBoard: Board,
  columns: Column[],
) {
  const { mutate, isPending } = useUpdateBoardWithColumns();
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
    setBoardNameError('');
    setSaveError('');
    setColumnInputs((prev) => {
      return prev.map((column) => {
        return { ...column, error: undefined };
      });
    });
    const validationResult = updateBoardWithColumnsSchema.safeParse({
      name: boardName,
      columns: columnInputs,
    });
    if (!validationResult.success) {
      const issues = validationResult.error.issues;
      for (const issue of issues) {
        const isBoardNameError = issue.path[0] === 'name';
        const isColumnError = issue.path[0] === 'columns';
        if (isBoardNameError) setBoardNameError(issue.message);
        if (isColumnError) {
          const columnIndex = issue.path[1];
          setColumnInputs((prev) => {
            return prev.map((column, index) => {
              const isTargetColulmn = index === columnIndex;
              return isTargetColulmn
                ? { ...column, error: issue.message }
                : column;
            });
          });
        }
      }
      return;
    }
    if (!selectedBoard.id) return;
    mutate(
      {
        boardId: selectedBoard.id,
        data: validationResult.data,
      },
      {
        onSuccess: () => {
          setBoardNameError('');
          setSaveError('');
          setColumnInputs((prev) => {
            return prev.map((column) => {
              return { ...column, error: undefined };
            });
          });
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
    setColumnInputs((prev) => {
      return prev.map((column) => {
        return { ...column, error: undefined };
      });
    });
    setSaveError('');
    handleCloseEditBoardModal();
  };
  const handleAddNewColumn = () => {
    setSaveError('');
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
    setSaveError('');
    setColumnInputs((prev) => {
      return prev.map((column) => {
        const isTargetColumn = column.clientId === targetId;
        return isTargetColumn
          ? { ...column, name: inputValue, error: undefined }
          : column;
      });
    });
  };
  const handleColumnColorChange = (targetId: string, inputValue: string) => {
    setSaveError('');
    setColumnInputs((prev) => {
      return prev.map((column) => {
        const isTargetColumn = column.clientId === targetId;
        return isTargetColumn ? { ...column, color: inputValue } : column;
      });
    });
  };
  const handleRemoveColumn = (targetId: string) => {
    setSaveError('');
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
