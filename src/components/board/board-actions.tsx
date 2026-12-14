'use client';

import type { Actions } from '@/types/board.type';
import { useEffect, useRef, useState } from 'react';
import { useBoardStore } from '@/stores/board.store';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import BoardActionsButton from './board-actions-button';
import AddTaskButtonMobile from '../task/add-task-button-mobile';
import BoardActionsMenu from './board-actions-menu';
import EditBoardModal from './edit-board-modal';
import ModalPortal from '../ui/modal-portal';
import useBoards from '@/hooks/use-boards';

export default function BoardActions() {
  const { data: boards } = useBoards();
  const [selectedAction, setSelectedAction] = useState<Actions>(null);
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const selectedBoard = boards?.find(({ id }) => id === selectedBoardId);
  const editDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const editDialog = editDialogRef.current;
    if (!editDialog) return;
    if (selectedAction === 'EDIT') {
      editDialog.showModal();
    } else {
      editDialog.close();
    }
  }, [selectedAction]);

  const handleOpenEditModal = () => {
    setSelectedAction('EDIT');
  };
  const handleCloseModal = () => {
    setSelectedAction(null);
  };

  return (
    <div className="flex items-center justify-end gap-4">
      <AddTaskButtonMobile />
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <BoardActionsButton />
        </DropdownMenu.Trigger>
        <BoardActionsMenu handleOpenEditModal={handleOpenEditModal} />
      </DropdownMenu.Root>
      {selectedBoard && (
        <ModalPortal>
          <EditBoardModal
            key={selectedBoard.id}
            handleCloseEditBoardModal={handleCloseModal}
            dialogRef={editDialogRef}
            selectedBoard={selectedBoard}
          />
        </ModalPortal>
      )}
    </div>
  );
}
