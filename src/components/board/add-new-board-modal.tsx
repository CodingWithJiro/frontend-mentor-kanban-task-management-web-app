import { ChangeEvent, Ref, SubmitEvent, useState } from 'react';
import { createBoardSchema } from '../../../shared/schemas/create-board.schema';
import CloseButton from '../ui/close-button';
import useCreateBoard from '@/hooks/use-create-board';
import { useBoardStore } from '@/stores/board.store';

interface AddNewBoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseAddNewBoardModal: () => void;
}

export default function AddNewBoardModal({
  dialogRef,
  handleCloseAddNewBoardModal,
}: AddNewBoardModalProps) {
  const { mutate, isPending } = useCreateBoard();
  const [boardName, setBoardName] = useState('');
  const [boardNameError, setBoardNameError] = useState('');
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationResult = createBoardSchema.safeParse({ name: boardName });
    if (!validationResult.success) {
      const errorMessage = validationResult.error.issues[0].message;
      setBoardNameError(errorMessage);
      return;
    }
    mutate(validationResult.data.name, {
      onSuccess: (newBoard) => {
        setBoardName('');
        setBoardNameError('');
        setSelectedBoardId(newBoard.id);
        handleCloseAddNewBoardModal();
      },
    });
  };
  const handleBoardNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardNameError('');
    setBoardName(e.target.value);
  };
  const handleClose = () => {
    setBoardName('');
    setBoardNameError('');
    handleCloseAddNewBoardModal();
  };

  return (
    <dialog
      className="bg-background-modal fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 transition-colors backdrop:bg-black/50 md:p-8"
      ref={dialogRef}
      closedby="none"
    >
      <CloseButton onClick={handleClose} />
      <h2 className="text-heading-l mb-6 font-bold">Add New Board</h2>
      <form className="flex flex-col" onSubmit={handleSubmit} noValidate>
        <label
          htmlFor="board-name"
          className={`${boardNameError ? 'text-red' : 'text-foreground'} text-heading-s mb-2 font-bold transition-colors`}
        >
          Board Name
        </label>
        <div className="relative mb-6">
          <input
            className={`placeholder:text-body-l text-body-l placeholder:text-foreground/25 w-full rounded-sm px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium ${boardNameError ? 'border-red hover:border-red focus-visible:border-red border' : 'border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple border'}`}
            onChange={handleBoardNameChange}
            value={boardName}
            aria-invalid={!!boardNameError}
            aria-describedby={!!boardNameError ? 'board-name-error' : undefined}
            type="text"
            id="board-name"
            placeholder="e.g. Web Design"
            required
          />
          {boardNameError && (
            <p
              id="board-name-error"
              className="text-red absolute -bottom-4.5 left-0 text-[0.70rem] font-medium"
            >
              {boardNameError}
            </p>
          )}
        </div>
        <fieldset className="mb-6">
          <legend className="text-heading-s mb-2 font-bold">
            Board Columns
          </legend>

          <ul className="mb-3 flex flex-col gap-3">
            <li className="flex justify-between gap-4">
              <input
                className="border-medium-gray/25 text-body-l hover:border-main-purple focus-visible:border-main-purple w-full rounded-sm border px-4 py-2 font-medium outline-none"
                type="text"
                aria-label="Todo"
                value="Todo"
              />
              <button
                type="button"
                className="text-medium-gray hover:text-red focus-visible:text-red cursor-pointer transition-colors outline-none"
              >
                <svg
                  width="14.85"
                  height="14.85"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g fill="currentColor" fillRule="evenodd">
                    <path d="m12.728 0 2.122 2.122L2.122 14.85 0 12.728z" />
                    <path d="M0 2.122 2.122 0 14.85 12.728l-2.122 2.122z" />
                  </g>
                </svg>
              </button>
            </li>

            <li className="flex justify-between gap-4">
              <input
                className="border-medium-gray/25 text-body-l hover:border-main-purple focus-visible:border-main-purple w-full rounded-sm border px-4 py-2 font-medium outline-none"
                type="text"
                aria-label="Doing"
                value="Doing"
              />
              <button
                type="button"
                className="text-medium-gray hover:text-red focus-visible:text-red cursor-pointer transition-colors outline-none"
              >
                <svg
                  width="14.85"
                  height="14.85"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g fill="currentColor" fillRule="evenodd">
                    <path d="m12.728 0 2.122 2.122L2.122 14.85 0 12.728z" />
                    <path d="M0 2.122 2.122 0 14.85 12.728l-2.122 2.122z" />
                  </g>
                </svg>
              </button>
            </li>
          </ul>

          <button
            className={`${isPending ? 'bg-medium-gray hover:bg-medium-gray cursor-not-allowed text-white' : 'bg-background-button-secondary hover:bg-background-button-secondary-hover cursor-pointer'} text-main-purple text-body-l focus-visible:outline-main-purple w-full rounded-[20px] p-2 font-bold outline-offset-4 outline-transparent transition-colors`}
            type="button"
            disabled={isPending}
          >
            + Add New Column
          </button>
        </fieldset>
        <button
          className={` ${isPending ? 'bg-medium-gray hover:bg-medium-gray cursor-not-allowed' : 'bg-main-purple hover:bg-main-purple-hover cursor-pointer'} text-body-l focus-visible:outline-main-purple w-full rounded-[20px] p-2 font-bold text-white outline-offset-4 outline-transparent transition-colors`}
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
        >
          {isPending ? 'Creating Board...' : 'Create New Board'}
        </button>
      </form>
    </dialog>
  );
}
