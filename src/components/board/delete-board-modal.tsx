import { Board } from '@/types/board.type';
import { Ref } from 'react';

interface DeleteBoardModalProps {
  handleCloseDeleteBoardModal: () => void;
  dialogRef: Ref<HTMLDialogElement | null>;
  selectedBoard: Board;
}

export default function DeleteBoardModal({
  handleCloseDeleteBoardModal,
  dialogRef,
  selectedBoard,
}: DeleteBoardModalProps) {
  return (
    <dialog ref={dialogRef}>
      <h2>Delete this board?</h2>

      <p>{`Are you sure you want to delete the '${selectedBoard.name}' board? This action will remove all columns and tasks and cannot be reversed.`}</p>

      <button type="button" className="outline-red cursor-pointer outline-1">
        Delete
      </button>
      <button
        type="button"
        className="outline-main-purple cursor-pointer outline-1"
        onClick={handleCloseDeleteBoardModal}
      >
        Cancel
      </button>
    </dialog>
  );
}
