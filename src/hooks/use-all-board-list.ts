import useBoards from '@/hooks/use-boards';
import { useBoardStore } from '@/stores/board.store';
import { useEffect } from 'react';

export default function useAllBoardList() {
  const { data, isLoading, isError, refetch } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  useEffect(() => {
    if (!data?.length) return;
    const selectedBoardExists = data.some(({ id }) => id === selectedBoardId);
    if (!selectedBoardExists) setSelectedBoardId(data[0].id);
  }, [data, selectedBoardId, setSelectedBoardId]);

  const handleClick = (id: number) => {
    setSelectedBoardId(id);
  };

  const hasNoBoards = data?.length === 0;
  const hasBoards = data && data.length > 0;
  const totalBoards = !data ? '' : `(${data.length})`;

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
  };
}
