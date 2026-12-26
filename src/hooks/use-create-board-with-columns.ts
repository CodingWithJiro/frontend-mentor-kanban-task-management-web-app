import type { CreateBoardWithColumnsInput } from '../../shared/schemas/create-board-with-columns.schema';
import type { Board } from '@/types/board.type';
import type { Column } from '@/types/column.type';
import { createBoardWithColumns } from '@/services/board.service';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useCreateBoardWithColumns() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateBoardWithColumnsInput) =>
      createBoardWithColumns(data),
    onSuccess: (newBoardWithColumns) => {
      queryClient.setQueryData<Board[]>(['boards'], (oldBoards) => {
        const newBoard = newBoardWithColumns.board;
        return [...(oldBoards ?? []), newBoard];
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
