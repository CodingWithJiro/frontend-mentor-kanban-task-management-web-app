import { Ref } from 'react';
import BoardModal from './board-modal';

interface EditBoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseEditBoardModal: () => void;
}

export default function EditBoardModal({
  dialogRef,
  handleCloseEditBoardModal,
}: EditBoardModalProps) {
  return (
    <BoardModal
      dialogRef={dialogRef}
      handleBoardNameChange={() => {}}
      handleClose={handleCloseEditBoardModal}
      handleSubmit={() => {}}
      boardName={''}
      boardNameError={''}
      isPending={false}
      modalTitle="Edit Board"
      actionName="Save Changes"
      pendingActionName="Saving Changes..."
    />
  );
}
