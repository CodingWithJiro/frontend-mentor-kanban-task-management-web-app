import { Ref } from 'react';
import TaskModal from './task-modal';
import useAddNewTaskModal from '@/hooks/use-add-new-task-modal';

interface AddNewTaskModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseModal: () => void;
}

export default function AddNewTaskModal({
  dialogRef,
  handleCloseModal,
}: AddNewTaskModalProps) {
  const {
    taskTitle,
    taskDescription,
    handleTaskTitleChange,
    handleTaskDescriptionChange,
  } = useAddNewTaskModal();

  return (
    <TaskModal
      dialogRef={dialogRef}
      modalTitle="Add New Task"
      taskTitle={taskTitle}
      taskDescription={taskDescription}
      handleTaskTitleChange={handleTaskTitleChange}
      handleTaskDescriptionChange={handleTaskDescriptionChange}
      handleCloseModal={handleCloseModal}
    />
  );
}
