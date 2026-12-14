'use client';

import type { Actions } from '@/types/board.type';
import { useEffect, useRef, useState } from 'react';
import { useBoardStore } from '@/stores/board.store';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import BoardActionsButton from './board-actions-button';
import AddTaskButtonMobile from '../task/add-task-button-mobile';
import BoardActionsMenu from './board-actions-menu';
import ModalPortal from '../ui/modal-portal';
import EditBoardModal from './edit-board-modal';
import DeleteBoardModal from './delete-board-modal';
import useBoards from '@/hooks/use-boards';

export default function BoardActions() {
  const { data: boards } = useBoards();
  const [selectedAction, setSelectedAction] = useState<Actions>(null);
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const selectedBoard = boards?.find(({ id }) => id === selectedBoardId);
  const editDialogRef = useRef<HTMLDialogElement>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    switch (selectedAction) {
      case 'EDIT': {
        editDialogRef.current?.showModal();
        break;
      }
      case 'DELETE': {
        deleteDialogRef.current?.showModal();
        break;
      }
      default: {
        editDialogRef.current?.close();
        deleteDialogRef.current?.close();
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
        <BoardActionsMenu
          handleOpenEditModal={handleOpenEditModal}
          handleOpenDeleteModal={handleOpenDeleteModal}
        />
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
      {selectedBoard && (
        <ModalPortal>
          <DeleteBoardModal
            key={selectedBoard.id}
            handleCloseDeleteBoardModal={handleCloseModal}
            dialogRef={deleteDialogRef}
            selectedBoard={selectedBoard}
          />
        </ModalPortal>
      )}
    </div>
  );
}
