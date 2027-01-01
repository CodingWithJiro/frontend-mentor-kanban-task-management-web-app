import { Subtask } from '@/types/subtask.type';
import { apiFetch } from './api-client.service';

export async function getSubtasks(
  boardId: number,
  columnId: number,
  taskId: number,
): Promise<Subtask[]> {
  const response = await apiFetch(
    `/api/boards/${boardId}/columns/${columnId}/tasks/${taskId}/subtasks`,
  );
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const subtasks = data.subtasks;
  return subtasks;
}
