'use client';

import { useBoardStore } from '@/stores/board.store';
import ColumnsContent from './columns-content';

export default function Columns() {
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  if (!selectedBoardId) return null;
  return <ColumnsContent selectedBoardId={selectedBoardId} />;
}
