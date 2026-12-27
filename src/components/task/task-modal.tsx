import { Ref } from 'react';

interface TaskModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseModal: () => void;
}

export default function TaskModal({
  dialogRef,
  handleCloseModal,
}: TaskModalProps) {
  return (
    <dialog ref={dialogRef} closedby="none" className="backdrop:bg-black/50">
      THIS IS THE TASK MODAL
      <button type="button" onClick={handleCloseModal}>
        CLOSE THIS TASK MODAL
      </button>
    </dialog>
  );
}
