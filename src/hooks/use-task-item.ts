import useSubtasks from './use-subtasks';

export default function useTaskItem(
  boardId: number,
  columnId: number,
  taskId: number,
) {
  const { data: subtasks } = useSubtasks(boardId, columnId, taskId);
  const totalSubtasks = subtasks?.length;
  const totalCompletedSubtasks = subtasks?.filter(
    ({ isCompleted }) => isCompleted,
  ).length;

  return { subtasks, totalSubtasks, totalCompletedSubtasks };
}
