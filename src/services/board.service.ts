import { Board } from '@/types/board.type';
import { apiFetch } from './api-client.service';

export async function getBoards(): Promise<Board[]> {
  const response = await apiFetch('/api/boards');
  const data = await response.json();
  const boards = data.boards;
  return boards;
}
