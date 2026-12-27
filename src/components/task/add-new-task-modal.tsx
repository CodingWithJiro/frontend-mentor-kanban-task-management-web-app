import { Ref } from 'react';
import TaskModal from './task-modal';

interface AddNewTaskModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseModal: () => void;
}

export default function AddNewTaskModal({
  dialogRef,
  handleCloseModal,
}: AddNewTaskModalProps) {
  return (
    <TaskModal
      dialogRef={dialogRef}
      modalTitle="Add New Task"
      handleCloseModal={handleCloseModal}
    />
  );
}
