import type { UpdateBoardWithColumnsInput } from '../../shared/schemas/update-board-with-columns.schema';
import type { CreateBoardWithColumnsInput } from '../../shared/schemas/create-board-with-columns.schema';
import type { UpdateBoardsPositionInput } from '../../shared/schemas/update-boards-position.schema';
import type { Board } from '@/types/board.type';
import { apiFetch } from './api-client.service';

export async function getBoards(): Promise<Board[]> {
  const response = await apiFetch('/api/boards');
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const boards = data.boards;
  return boards;
}

export async function getBoard(boardId: number): Promise<Board> {
  const response = await apiFetch(`/api/boards/${boardId}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const board = data.board;
  return board;
}

export async function updateBoard(
  boardId: number,
  boardName: string,
): Promise<Board> {
  const response = await apiFetch(`/api/boards/${boardId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: boardName }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const board = data.board;
  return board;
}

export async function updateBoardWithColumns(
  boardId: number,
  data: UpdateBoardWithColumnsInput,
) {
  const response = await apiFetch(`/api/boards/${boardId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Something went wrong.');
  return result;
}

export async function updateBoardsPosition(
  data: UpdateBoardsPositionInput,
): Promise<Board[]> {
  const response = await apiFetch('/api/boards', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Something went wrong.');
  return result.boards;
}

export async function createBoard(boardName: string): Promise<Board> {
  const response = await apiFetch('/api/boards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: boardName }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const board = data.board;
  return board;
}

export async function createBoardWithColumns(
  data: CreateBoardWithColumnsInput,
) {
  const response = await apiFetch('/api/boards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Something went wrong.');
  return result;
}

export async function deleteBoard(boardId: number): Promise<string> {
  const response = await apiFetch(`/api/boards/${boardId}`, {
    method: 'DELETE',
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  const message = data.message;
  return message;
}
