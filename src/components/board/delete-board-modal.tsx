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
    <dialog
      ref={dialogRef}
      className="bg-background-modal fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 backdrop:bg-black/50 md:p-8"
      closedby="none"
    >
      <h2 className="text-heading-l text-red mb-6 font-bold">
        Delete this board?
      </h2>

      <p className="text-body-l text-medium-gray mb-6 font-medium">{`Are you sure you want to delete the '${selectedBoard.name}' board? This action will remove all columns and tasks and cannot be reversed.`}</p>

      <div className="flex flex-col gap-4 md:flex-row">
        <button
          type="button"
          className="bg-red text-body-l hover:bg-red-hover focus-visible:outline-red w-full cursor-pointer rounded-[20px] px-4 py-2 font-bold text-white outline-offset-4 outline-transparent transition-colors focus-visible:outline-2"
        >
          Delete
        </button>
        <button
          type="button"
          className="bg-background-button-secondary text-main-purple text-body-l hover:bg-background-button-secondary-hover focus-visible:outline-main-purple w-full cursor-pointer rounded-[20px] px-4 py-2 font-bold outline-offset-4 outline-transparent transition-colors focus-visible:outline-2"
          onClick={handleCloseDeleteBoardModal}
        >
          Cancel
        </button>
      </div>
    </dialog>
  );
}
