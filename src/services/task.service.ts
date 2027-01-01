import type { CreateTaskWithSubtasksInput } from '../../shared/schemas/create-task-with-subtasks.schema';
import type { Task } from '@/types/task.type';
import { apiFetch } from './api-client.service';

export async function getTasks(
  boardId: number,
  columnId: number,
): Promise<Task[]> {
  const response = await apiFetch(
    `/api/boards/${boardId}/columns/${columnId}/tasks`,
  );
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const tasks = data.tasks;
  return tasks;
}

export async function createTaskWithSubtasks(
  boardId: number,
  columnId: number,
  data: CreateTaskWithSubtasksInput,
) {
  const response = await apiFetch(
    `/api/boards/${boardId}/columns/${columnId}/tasks`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    },
  );
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Something went wrong.');
  return result;
}
