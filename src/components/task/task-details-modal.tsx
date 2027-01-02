import { useEffect, useRef } from 'react';

interface TaskDetailsModalProps {
  handleCloseTaskDetailsModal: () => void;
}

export default function TaskDetailsModal({
  handleCloseTaskDetailsModal,
}: TaskDetailsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={handleCloseTaskDetailsModal}
      closedby="any"
    >
      THIS IS THE TASK DETAILS MODAL
    </dialog>
  );
}
