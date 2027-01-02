import { Ref } from 'react';
import TaskModal from './task-modal';
import useAddNewTaskModal from '@/hooks/use-add-new-task-modal';
import { Column } from '@/types/column.type';

interface AddNewTaskModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  boardId: number;
  columns: Column[];
  handleCloseModal: () => void;
}

export default function AddNewTaskModal({
  dialogRef,
  boardId,
  columns,
  handleCloseModal,
}: AddNewTaskModalProps) {
  const {
    taskTitle,
    taskDescription,
    subtaskInputs,
    selectedColumnId,
    taskTitleError,
    createError,
    isPending,
    handleSubmit,
    handleTaskTitleChange,
    handleTaskDescriptionChange,
    handleSubtaskInputChange,
    handleAddNewSubtask,
    handleRemoveSubtask,
    handleDragEnd,
    handleSelectColumn,
    handleClose,
  } = useAddNewTaskModal(boardId, columns, handleCloseModal);

  return (
    <TaskModal
      dialogRef={dialogRef}
      modalTitle="Add New Task"
      taskTitle={taskTitle}
      taskDescription={taskDescription}
      subtaskInputs={subtaskInputs}
      columns={columns}
      selectedColumnId={selectedColumnId}
      taskTitleError={taskTitleError}
      createError={createError}
      isPending={isPending}
      actionName="Create Task"
      pendingActionName="Creating Task..."
      handleSubmit={handleSubmit}
      handleTaskTitleChange={handleTaskTitleChange}
      handleTaskDescriptionChange={handleTaskDescriptionChange}
      handleSubtaskInputChange={handleSubtaskInputChange}
      handleAddNewSubtask={handleAddNewSubtask}
      handleRemoveSubtask={handleRemoveSubtask}
      handleDragEnd={handleDragEnd}
      handleSelectColumn={handleSelectColumn}
      handleClose={handleClose}
    />
  );
}
