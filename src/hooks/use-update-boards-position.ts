import type { UpdateBoardsPositionInput } from '../../shared/schemas/update-boards-position.schema';
import type { Board } from '@/types/board.type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBoardsPosition } from '@/services/board.service';

export default function useUpdateBoardsPosition() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateBoardsPositionInput) => updateBoardsPosition(data),
    onMutate: async ({ boardIds }) => {
      await queryClient.cancelQueries({ queryKey: ['boards'] });
      const previousBoards = queryClient.getQueryData<Board[]>(['boards']);
      queryClient.setQueryData<Board[]>(['boards'], (oldBoards) => {
        if (!oldBoards) return oldBoards;
        const newBoards = boardIds.flatMap((boardId) => {
          const targetBoard = oldBoards.find(({ id }) => id === boardId);
          return targetBoard ? [targetBoard] : [];
        });
        return newBoards;
      });
      return previousBoards;
    },
    onError: (_error, _variables, context) => {
      if (context) queryClient.setQueryData(['boards'], context);
    },
    onSuccess: (newBoards) => {
      queryClient.setQueryData<Board[]>(['boards'], newBoards);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] });
    },
  });
}
