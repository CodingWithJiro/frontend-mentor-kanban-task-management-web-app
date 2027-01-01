import { getSubtasks } from '@/services/subtask.service';
import { useAuthStore } from '@/stores/auth.store';
import { useQuery } from '@tanstack/react-query';

export default function useSubtasks(
  boardId: number,
  columnId: number,
  taskId: number,
) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);
  const areValidIds = boardId > 0 && columnId > 0 && taskId > 0;
  const isEnabled = isAuthInitialized && !!accessToken && areValidIds;

  return useQuery({
    queryKey: ['subtasks', taskId],
    queryFn: () => getSubtasks(boardId, columnId, taskId),
    enabled: isEnabled,
  });
}
