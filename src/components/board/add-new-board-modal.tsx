import { Ref } from 'react';

interface AddNewBoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseAddNewBoardModal: () => void;
}

export default function AddNewBoardModal({
  dialogRef,
  handleCloseAddNewBoardModal,
}: AddNewBoardModalProps) {
  return (
    <dialog ref={dialogRef}>
      ADD NEW BOARD MODAL
      <button onClick={handleCloseAddNewBoardModal} type="button">
        Close modal
      </button>
    </dialog>
  );
}
