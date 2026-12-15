import type { Board } from '@/types/board.type';
import { deleteBoard } from '@/services/board.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useBoardStore } from '@/stores/board.store';

export default function useDeleteBoard() {
  const queryClient = useQueryClient();
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  return useMutation({
    mutationFn: (boardId: number) => deleteBoard(boardId),
    onMutate: async (boardId) => {
      await queryClient.cancelQueries({ queryKey: ['boards'] });
      const previousBoards = queryClient.getQueryData<Board[]>(['boards']);
      queryClient.setQueryData<Board[]>(['boards'], (oldBoards) => {
        const newBoards = oldBoards?.filter(({ id }) => id !== boardId);
        return newBoards;
      });
      return { previousBoards };
    },
    onError: (_error, _boardId, context) => {
      if (context?.previousBoards) {
        queryClient.setQueryData(['boards'], context.previousBoards);
      }
    },
    onSuccess: (_message, deletedBoardId, context) => {
      const selectedBoardId = useBoardStore.getState().selectedBoardId;
      if (deletedBoardId !== selectedBoardId) return;
      if (!context || !context?.previousBoards) return;
      const remainingBoards = context.previousBoards.filter(
        (board) => board.id !== deletedBoardId,
      );
      const isEmpty = remainingBoards.length === 0;
      const newSelectedBoardId = isEmpty ? null : remainingBoards[0].id;
      setSelectedBoardId(newSelectedBoardId);
    },
    onSettled: () => {
      return queryClient.invalidateQueries({ queryKey: ['boards'] });
    },
  });
}
