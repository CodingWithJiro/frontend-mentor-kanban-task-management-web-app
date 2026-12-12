import { Ref } from 'react';
import CloseButton from '../ui/close-button';

interface EditBoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseEditBoardModal: () => void;
}

export default function EditBoardModal({
  dialogRef,
  handleCloseEditBoardModal,
}: EditBoardModalProps) {
  return (
    <dialog ref={dialogRef} closedby="none">
      <CloseButton onClick={handleCloseEditBoardModal} />
      EDIT BOARD MODAL HERE
    </dialog>
  );
}
