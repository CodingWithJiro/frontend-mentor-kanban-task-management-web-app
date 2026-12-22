import type { UpdateBoardWithColumnsInput } from '../../shared/schemas/update-board-with-columns.schema';
import type { Board } from '@/types/board.type';
import type { Column } from '@/types/column.type';
import { updateBoardWithColumns } from '@/services/board.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useUpdateBoardWithColumns() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      boardId,
      data,
    }: {
      boardId: number;
      data: UpdateBoardWithColumnsInput;
    }) => updateBoardWithColumns(boardId, data),
    onSuccess: (newBoardWithColumns) => {
      queryClient.setQueryData<Board[]>(['boards'], (oldBoards) => {
        if (!oldBoards) return oldBoards;
        const newBoards = oldBoards.map((oldBoard) => {
          const isUpdatedBoard = oldBoard.id === newBoardWithColumns.board.id;
          return isUpdatedBoard ? newBoardWithColumns.board : oldBoard;
        });
        return newBoards;
      });
      queryClient.setQueryData<Column[]>(
        ['columns', newBoardWithColumns.board.id],
        newBoardWithColumns.columns,
      );
      queryClient.setQueryData<Board>(
        ['board', newBoardWithColumns.board.id],
        newBoardWithColumns.board,
      );
    },
  });
}
