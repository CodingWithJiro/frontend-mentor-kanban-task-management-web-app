'use client';

import Image from 'next/image';
import EditableBoardName from '../board/editable-board-name';
import BoardThemeSwitcherButton from '../board/board-theme-switcher-button';
import { useBoardStore } from '@/stores/board.store';
import useBoards from '@/hooks/use-boards';

export default function BoardSelector() {
  const { data } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const selectedBoard = data?.find(({ id }) => id === selectedBoardId);

  return (
    <section className="flex items-center justify-start gap-4">
      <Image src="/icons/logo-mobile.svg" width={24} height={25} alt="" />

      <div className="flex items-center justify-start">
        <EditableBoardName key={selectedBoard?.id} board={selectedBoard} />
        <BoardThemeSwitcherButton />
      </div>
    </section>
  );
}
