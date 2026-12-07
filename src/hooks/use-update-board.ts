import type { Board } from '@/types/board.type';
import { updateBoard } from '@/services/board.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useUpdateBoard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      boardId,
      boardName,
    }: {
      boardId: number;
      boardName: string;
    }) => updateBoard(boardId, boardName),
    onMutate: ({ boardId, boardName }) => {
      void queryClient.cancelQueries({ queryKey: ['boards'] });
      const previousBoards = queryClient.getQueryData<Board[]>(['boards']);
      queryClient.setQueryData<Board[]>(['boards'], (oldBoards) => {
        return oldBoards?.map((board) => {
          const isSameBoard = board.id === boardId;
          return isSameBoard ? { ...board, name: boardName } : board;
        });
      });
      return { previousBoards };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousBoards) {
        queryClient.setQueryData(['boards'], context.previousBoards);
      }
    },
    onSuccess: (updatedBoard) => {
      queryClient.setQueryData<Board[]>(['boards'], (oldBoards) => {
        if (!oldBoards) return oldBoards;
        return oldBoards.map((oldBoard) => {
          const isUpdatedBoard = updatedBoard.id === oldBoard.id;
          return isUpdatedBoard ? updatedBoard : oldBoard;
        });
      });
    },
  });
}
