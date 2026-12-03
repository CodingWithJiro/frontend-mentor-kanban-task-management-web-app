import { getBoard } from '@/services/board.service';
import { useAuthStore } from '@/stores/auth.store';
import { useQuery } from '@tanstack/react-query';

export default function useBoard(boardId: number | null) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);
  const isEnabled = isAuthInitialized && !!accessToken && boardId !== null;

  return useQuery({
    queryKey: ['board', boardId],
    queryFn: () => getBoard(boardId!),
    enabled: isEnabled,
  });
}
