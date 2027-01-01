import { getTasks } from '@/services/task.service';
import { useAuthStore } from '@/stores/auth.store';
import { useQuery } from '@tanstack/react-query';

export default function useTasks(boardId: number, columnId: number) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);
  const areValidIds = boardId > 0 && columnId > 0;
  const isEnabled = isAuthInitialized && !!accessToken && areValidIds;

  return useQuery({
    queryKey: ['tasks', columnId],
    queryFn: () => getTasks(boardId, columnId),
    enabled: isEnabled,
  });
}
