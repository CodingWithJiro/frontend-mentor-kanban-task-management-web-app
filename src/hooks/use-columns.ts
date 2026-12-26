import { getColumns } from '@/services/column.service';
import { useAuthStore } from '@/stores/auth.store';
import { useQuery } from '@tanstack/react-query';

export default function useColumns(boardId: number) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);
  const isEnabled = isAuthInitialized && !!accessToken && boardId > 0;

  return useQuery({
    queryKey: ['columns', boardId],
    queryFn: () => getColumns(boardId),
    enabled: isEnabled,
  });
}
