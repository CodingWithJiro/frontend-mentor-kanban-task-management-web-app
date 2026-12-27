import { useBoardStore } from '@/stores/board.store';
import useColumns from './use-columns';

export default function useAddTaskButtonMobile() {
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const { data: columns } = useColumns(selectedBoardId ?? 0);
  const isDisabled = !columns?.length;
  return { isDisabled };
}
