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
    subtaskInputs,
    handleTaskTitleChange,
    handleTaskDescriptionChange,
    handleSubtaskInputChange,
    handleAddNewSubtask,
    handleRemoveSubtask,
    handleDragEnd,
  } = useAddNewTaskModal();

  return (
    <TaskModal
      dialogRef={dialogRef}
      modalTitle="Add New Task"
      taskTitle={taskTitle}
      taskDescription={taskDescription}
      subtaskInputs={subtaskInputs}
      handleTaskTitleChange={handleTaskTitleChange}
      handleTaskDescriptionChange={handleTaskDescriptionChange}
      handleSubtaskInputChange={handleSubtaskInputChange}
      handleAddNewSubtask={handleAddNewSubtask}
      handleRemoveSubtask={handleRemoveSubtask}
      handleDragEnd={handleDragEnd}
      handleCloseModal={handleCloseModal}
    />
  );
}
