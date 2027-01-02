import type { CreateTaskWithSubtasksInput } from '../../shared/schemas/create-task-with-subtasks.schema';
import type { Subtask } from '@/types/subtask.type';
import type { Task } from '@/types/task.type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTaskWithSubtasks } from '@/services/task.service';

export default function useCreateTaskWithSubtasks() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      boardId,
      columnId,
      data,
    }: {
      boardId: number;
      columnId: number;
      data: CreateTaskWithSubtasksInput;
    }) => createTaskWithSubtasks(boardId, columnId, data),
    onSuccess: (newTaskWithSubtasks) => {
      queryClient.setQueryData<Task[]>(
        ['tasks', newTaskWithSubtasks.task.columnId],
        (oldTasks) => {
          const newTask = newTaskWithSubtasks.task;
          return [...(oldTasks ?? []), newTask];
        },
      );
      queryClient.setQueryData<Subtask[]>(
        ['subtasks', newTaskWithSubtasks.task.id],
        newTaskWithSubtasks.subtasks,
      );
    },
  });
}
