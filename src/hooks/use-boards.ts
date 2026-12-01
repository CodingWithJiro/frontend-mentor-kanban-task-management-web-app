import { getBoards } from '@/services/board.service';
import { useAuthStore } from '@/stores/auth.store';
import { useQuery } from '@tanstack/react-query';

export default function useBoards() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);
  const isEnabled = isAuthInitialized && !!accessToken;

  return useQuery({
    queryKey: ['boards'],
    queryFn: getBoards,
    enabled: isEnabled,
  });
}
