import { Column } from '@/types/column.type';
import { apiFetch } from './api-client.service';

export async function getColumns(boardId: number): Promise<Column[]> {
  const response = await apiFetch(`/api/boards/${boardId}/columns`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const columns = data.columns;
  return columns;
}
