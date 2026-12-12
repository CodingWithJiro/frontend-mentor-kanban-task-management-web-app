'use client';

import type { Actions } from '@/types/board.type';
import { useEffect, useRef, useState } from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import BoardActionsButton from './board-actions-button';
import AddTaskButtonMobile from '../task/add-task-button-mobile';
import BoardActionsMenu from './board-actions-menu';
import EditBoardModal from './edit-board-modal';
import ModalPortal from '../ui/modal-portal';

export default function BoardActions() {
  const [selectedAction, setSelectedAction] = useState<Actions>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!selectedAction) return;
    if (selectedAction === 'EDIT') {
      const editDialog = editDialogRef.current;
      if (!editDialog) return;
      if (!editDialog.open) {
        editDialog.showModal();
      } else {
        editDialog.close();
      }
    }
  }, [selectedAction]);

  const handleOpenEditModal = () => {
    setSelectedAction('EDIT');
  };
  const handleOpenDeleteModal = () => {
    setSelectedAction('DELETE');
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
      <ModalPortal>
        <EditBoardModal
          handleCloseEditBoardModal={handleCloseModal}
          dialogRef={editDialogRef}
        />
      </ModalPortal>
    </div>
  );
}
