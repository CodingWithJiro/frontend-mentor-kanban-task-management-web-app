import { Board } from '@/types/board.type';
import BoardModal from './board-modal';
import useEditBoardModal from '@/hooks/use-edit-board-modal';
import { Column } from '@/types/column.type';

interface EditBoardModalProps {
  handleCloseEditBoardModal: () => void;
  selectedBoard: Board;
  columns: Column[];
}

export default function EditBoardModal({
  handleCloseEditBoardModal,
  selectedBoard,
  columns,
}: EditBoardModalProps) {
  const {
    handleBoardNameChange,
    handleClose,
    handleSubmit,
    handleAddNewColumn,
    handleColumnNameChange,
    handleColumnColorChange,
    handleRemoveColumn,
    handleDragEnd,
    boardName,
    boardNameError,
    isPending,
    dialogRef,
    saveError,
    columnInputs,
  } = useEditBoardModal(handleCloseEditBoardModal, selectedBoard, columns);

  return (
    <BoardModal
      dialogRef={dialogRef}
      handleBoardNameChange={handleBoardNameChange}
      handleClose={handleClose}
      handleSubmit={handleSubmit}
      handleAddNewColumn={handleAddNewColumn}
      handleColumnNameChange={handleColumnNameChange}
      handleColumnColorChange={handleColumnColorChange}
      handleRemoveColumn={handleRemoveColumn}
      handleDragEnd={handleDragEnd}
      boardName={boardName}
      boardNameError={boardNameError}
      isPending={isPending}
      saveError={saveError}
      modalTitle="Edit Board"
      actionName="Save Changes"
      pendingActionName="Saving Changes..."
      columnInputs={columnInputs}
    />
  );
}
