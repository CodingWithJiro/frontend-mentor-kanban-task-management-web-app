import { useState } from 'react';
import useSubtasks from './use-subtasks';

export default function useTaskItem(
  boardId: number,
  columnId: number,
  taskId: number,
) {
  const { data: subtasks } = useSubtasks(boardId, columnId, taskId);
  const [isTaskDetailsOpen, setIsTaskDetailsOpen] = useState(false);

  const handleOpenTaskDetailsModal = () => {
    setIsTaskDetailsOpen(true);
  };
  const handleCloseTaskDetailsModal = () => {
    setIsTaskDetailsOpen(false);
  };

  const totalSubtasks = subtasks?.length;
  const totalCompletedSubtasks = subtasks?.filter(
    ({ isCompleted }) => isCompleted,
  ).length;

  return {
    subtasks,
    totalSubtasks,
    totalCompletedSubtasks,
    isTaskDetailsOpen,
    handleOpenTaskDetailsModal,
    handleCloseTaskDetailsModal,
  };
}
