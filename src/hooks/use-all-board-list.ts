import useBoards from './use-boards';
import useUpdateBoardsPosition from './use-update-boards-position';
import { useBoardStore } from '@/stores/board.store';
import { DragEndEvent } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';
import { useEffect } from 'react';

export default function useAllBoardList() {
  const { data, isLoading, isError, refetch } = useBoards();
  const { mutate } = useUpdateBoardsPosition();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  useEffect(() => {
    if (!data?.length) return;
    const selectedBoardExists = data.some(({ id }) => id === selectedBoardId);
    if (!selectedBoardExists) setSelectedBoardId(data[0].id);
  }, [data, selectedBoardId, setSelectedBoardId]);

  const hasNoBoards = data?.length === 0;
  const hasBoards = data && data.length > 0;
  const totalBoards = !data ? '' : `(${data.length})`;

  const handleClick = (id: number) => {
    setSelectedBoardId(id);
  };
  const handleDragEnd = (e: DragEndEvent) => {
    if (e.canceled) return;
    const { source } = e.operation;
    if (!source) return;
    if (isSortable(source) && hasBoards) {
      const { initialIndex, index } = source;
      if (initialIndex === index) return;
      const reorderedBoards = [...data];
      const [movedBoard] = reorderedBoards.splice(initialIndex, 1);
      reorderedBoards.splice(index, 0, movedBoard);
      const boardIds = reorderedBoards.map(({ id }) => id);
      mutate({ boardIds });
    }
  };

  return {
    data,
    isLoading,
    isError,
    refetch,
    hasNoBoards,
    hasBoards,
    totalBoards,
    selectedBoardId,
    handleClick,
    handleDragEnd,
  };
}
