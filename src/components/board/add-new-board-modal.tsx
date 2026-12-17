'use client';

import type { Ref } from 'react';
import useAddNewBoardModal from '@/hooks/use-add-new-board-modal';
import BoardModal from './board-modal';

interface AddNewBoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseAddNewBoardModal: () => void;
}

export default function AddNewBoardModal({
  dialogRef,
  handleCloseAddNewBoardModal,
}: AddNewBoardModalProps) {
  const {
    boardName,
    boardNameError,
    isPending,
    createError,
    handleBoardNameChange,
    handleSubmit,
    handleClose,
  } = useAddNewBoardModal(handleCloseAddNewBoardModal);

  return (
    <BoardModal
      dialogRef={dialogRef}
      handleBoardNameChange={handleBoardNameChange}
      handleClose={handleClose}
      handleSubmit={handleSubmit}
      boardName={boardName}
      boardNameError={boardNameError}
      isPending={isPending}
      createError={createError}
      modalTitle="Add New Board"
      actionName="Create New Board"
      pendingActionName="Creating Board..."
    />
  );
}
