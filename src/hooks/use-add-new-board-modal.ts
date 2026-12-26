import { ChangeEvent, SubmitEvent, useState } from 'react';
import { useBoardStore } from '@/stores/board.store';
import { createBoardWithColumnsSchema } from '../../shared/schemas/create-board-with-columns.schema';
import useCreateBoardWithColumns from './use-create-board-with-columns';
import { ColumnInput } from '@/types/column.type';
import { DragEndEvent } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';

export default function useAddNewBoardModal(
  handleCloseAddNewBoardModal: () => void,
) {
  const { mutate, isPending } = useCreateBoardWithColumns();
  const [boardName, setBoardName] = useState('');
  const [boardNameError, setBoardNameError] = useState('');
  const [createError, setCreateError] = useState('');
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);
  const [columnInputs, setColumnInputs] = useState<ColumnInput[]>([
    {
      clientId: crypto.randomUUID(),
      name: '',
      color: '#FFFFFF',
    },
  ]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBoardNameError('');
    setCreateError('');
    setColumnInputs((prev) => {
      return prev.map((column) => {
        return { ...column, error: undefined };
      });
    });
    const validationResult = createBoardWithColumnsSchema.safeParse({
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
    mutate(validationResult.data, {
      onSuccess: (newBoardWithColumns) => {
        setBoardName('');
        setBoardNameError('');
        setCreateError('');
        setColumnInputs([
          {
            clientId: crypto.randomUUID(),
            name: '',
            color: '#FFFFFF',
          },
        ]);
        setSelectedBoardId(newBoardWithColumns.board.id);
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
    setColumnInputs((prev) => {
      return prev.map((column) => {
        return { ...column, error: undefined };
      });
    });
    handleCloseAddNewBoardModal();
  };
  const handleAddNewColumn = () => {
    setCreateError('');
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
    setCreateError('');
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
    setCreateError('');
    setColumnInputs((prev) => {
      return prev.map((column) => {
        const isTargetColumn = column.clientId === targetId;
        return isTargetColumn ? { ...column, color: inputValue } : column;
      });
    });
  };
  const handleRemoveColumn = (targetId: string) => {
    setCreateError('');
    setColumnInputs((prev) => {
      return prev.filter((column) => {
        const isTargetColumn = column.clientId === targetId;
        return !isTargetColumn;
      });
    });
  };
  const handleDragEnd = () => (event: DragEndEvent) => {
    if (event.canceled) return;
    const { source } = event.operation;
    if (!source) return;
    if (isSortable(source)) {
      const { initialIndex, index } = source;
      if (initialIndex === index) return;
      setColumnInputs((prev) => {
        const columnInputsUpdated = [...prev];
        const [movedColumn] = columnInputsUpdated.splice(initialIndex, 1);
        columnInputsUpdated.splice(index, 0, movedColumn);
        return columnInputsUpdated;
      });
    }
  };

  return {
    handleBoardNameChange,
    handleSubmit,
    handleClose,
    handleAddNewColumn,
    handleColumnNameChange,
    handleColumnColorChange,
    handleRemoveColumn,
    handleDragEnd,
    boardName,
    boardNameError,
    isPending,
    createError,
    columnInputs,
  };
}
