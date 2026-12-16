import type { ChangeEvent, Ref, SubmitEvent } from 'react';
import CloseButton from '../ui/close-button';

interface BoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleBoardNameChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  handleClose: () => void;
  boardName: string;
  boardNameError: string;
  isPending: boolean;
  modalTitle: string;
  actionName: string;
  pendingActionName: string;
}

export default function BoardModal({
  dialogRef,
  handleBoardNameChange,
  handleClose,
  handleSubmit,
  boardName,
  boardNameError,
  isPending,
  modalTitle,
  actionName,
  pendingActionName,
}: BoardModalProps) {
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="board-modal-title"
      aria-busy={isPending}
      closedby="none"
      className="bg-background-modal fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 transition-colors backdrop:bg-black/50 md:p-8"
    >
      <CloseButton onClick={handleClose} isPending={isPending} />
      <h2 id="board-modal-title" className="text-heading-l mb-6 font-bold">
        {modalTitle}
      </h2>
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
              role="alert"
              aria-atomic="true"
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
                className="border-medium-gray/25 text-body-l hover:border-main-purple focus-visible:border-main-purple placeholder:text-body-l placeholder:text-foreground/25 w-full rounded-sm border px-4 py-2 font-medium outline-none placeholder:font-medium"
                type="text"
                aria-label="Todo"
                placeholder="Add column here"
              />
              <button
                type="button"
                aria-label="Remove column"
                className="text-medium-gray hover:text-red focus-visible:text-red cursor-pointer transition-colors outline-none"
              >
                <svg
                  width="14.85"
                  height="14.85"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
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
                className="border-medium-gray/25 text-body-l hover:border-main-purple focus-visible:border-main-purple placeholder:text-body-l placeholder:text-foreground/25 w-full rounded-sm border px-4 py-2 font-medium outline-none placeholder:font-medium"
                type="text"
                aria-label="Doing"
                placeholder="Add column here"
              />
              <button
                type="button"
                aria-label="Remove column"
                className="text-medium-gray hover:text-red focus-visible:text-red cursor-pointer transition-colors outline-none"
              >
                <svg
                  width="14.85"
                  height="14.85"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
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
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          className={` ${isPending ? 'bg-medium-gray hover:bg-medium-gray cursor-not-allowed' : 'bg-main-purple hover:bg-main-purple-hover cursor-pointer'} text-body-l focus-visible:outline-main-purple w-full rounded-[20px] p-2 font-bold text-white outline-offset-4 outline-transparent transition-colors`}
        >
          {isPending ? pendingActionName : actionName}
        </button>
      </form>
    </dialog>
  );
}
