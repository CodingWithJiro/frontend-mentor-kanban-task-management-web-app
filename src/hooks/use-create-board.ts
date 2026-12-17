import type { Board } from '@/types/board.type';
import { createBoard } from '@/services/board.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useCreateBoard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (boardName: string) => createBoard(boardName),
    onSuccess: (newBoard) => {
      queryClient.setQueryData<Board[]>(['boards'], (oldBoards) => {
        if (!oldBoards) return oldBoards;
        return [...oldBoards, newBoard];
      });
    },
  });
}
