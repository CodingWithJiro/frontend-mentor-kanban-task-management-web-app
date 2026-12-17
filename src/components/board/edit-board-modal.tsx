import { Board } from '@/types/board.type';
import BoardModal from './board-modal';
import useEditBoardModal from '@/hooks/use-edit-board-modal';

interface EditBoardModalProps {
  handleCloseEditBoardModal: () => void;
  selectedBoard: Board;
}

export default function EditBoardModal({
  handleCloseEditBoardModal,
  selectedBoard,
}: EditBoardModalProps) {
  const {
    handleBoardNameChange,
    handleClose,
    handleSubmit,
    boardName,
    boardNameError,
    isPending,
    dialogRef,
    saveError,
  } = useEditBoardModal(handleCloseEditBoardModal, selectedBoard);

  return (
    <BoardModal
      dialogRef={dialogRef}
      handleBoardNameChange={handleBoardNameChange}
      handleClose={handleClose}
      handleSubmit={handleSubmit}
      boardName={boardName}
      boardNameError={boardNameError}
      isPending={isPending}
      saveError={saveError}
      modalTitle="Edit Board"
      actionName="Save Changes"
      pendingActionName="Saving Changes..."
    />
  );
}
