import useDeleteBoardModal from '@/hooks/use-delete-board-modal';
import { CircleAlert } from 'lucide-react';
import { Board } from '@/types/board.type';

interface DeleteBoardModalProps {
  handleCloseDeleteBoardModal: () => void;
  selectedBoard: Board;
}

export default function DeleteBoardModal({
  handleCloseDeleteBoardModal,
  selectedBoard,
}: DeleteBoardModalProps) {
  const { handleDelete, isPending, dialogRef, error } = useDeleteBoardModal(
    selectedBoard.id,
    handleCloseDeleteBoardModal,
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-board-title"
      aria-describedby="delete-board-description"
      closedby="none"
      className="bg-background-modal fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 backdrop:bg-black/50 md:p-8"
    >
      <h2
        id="delete-board-title"
        className="text-heading-l text-red mb-6 font-bold"
      >
        Delete this board?
      </h2>

      <p
        id="delete-board-description"
        className={`text-body-l text-medium-gray ${error ? 'mb-3' : 'mb-6'} font-medium`}
      >
        {`Are you sure you want to delete the '${selectedBoard.name}' board? This action will remove all columns and tasks and cannot be reversed.`}
      </p>

      {error && (
        <p
          role="alert"
          id="delete-board-error"
          aria-atomic="true"
          className="text-red text-body-l bg-red/20 mb-3 flex items-center justify-start gap-2 rounded-md px-4 py-2 font-bold"
        >
          <CircleAlert size={16} aria-hidden="true" />
          {error.message || 'Something went wrong. Please try again.'}
        </p>
      )}

      <div className="flex flex-col gap-4 md:flex-row">
        <button
          type="button"
          onClick={handleDelete}
          aria-busy={isPending}
          aria-disabled={isPending}
          aria-describedby={error ? 'delete-board-error' : undefined}
          disabled={isPending}
          className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-red hover:bg-red-hover text-body-l focus-visible:outline-red w-full cursor-pointer rounded-[20px] px-4 py-2 font-bold text-white outline-offset-4 outline-transparent transition-colors focus-visible:outline-2 disabled:cursor-not-allowed"
        >
          {isPending ? 'Deleting Board...' : 'Delete'}
        </button>

        <button
          type="button"
          onClick={handleCloseDeleteBoardModal}
          aria-disabled={isPending}
          disabled={isPending}
          className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-background-button-secondary text-main-purple hover:bg-background-button-secondary-hover focus-visible:outline-main-purple text-body-l w-full cursor-pointer rounded-[20px] px-4 py-2 font-bold outline-offset-4 outline-transparent transition-colors focus-visible:outline-2 disabled:cursor-not-allowed disabled:text-white"
        >
          Cancel
        </button>
      </div>
    </dialog>
  );
}
