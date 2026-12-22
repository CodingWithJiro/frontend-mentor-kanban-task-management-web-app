import type { ChangeEvent, Ref, SubmitEvent } from 'react';
import { ColumnInput } from '@/types/column.type';
import { CircleAlert } from 'lucide-react';
import CloseButton from '../ui/close-button';

interface BoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleBoardNameChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  handleClose: () => void;
  handleAddNewColumn: () => void;
  handleColumnNameChange: (targetId: string, inputValue: string) => void;
  handleColumnColorChange: (targetId: string, inputValue: string) => void;
  handleRemoveColumn: (targetId: string) => void;
  boardName: string;
  boardNameError: string;
  createError?: string;
  saveError?: string;
  isPending: boolean;
  modalTitle: string;
  actionName: string;
  pendingActionName: string;
  columnInputs: ColumnInput[];
}

export default function BoardModal({
  dialogRef,
  handleBoardNameChange,
  handleClose,
  handleSubmit,
  handleAddNewColumn,
  handleColumnNameChange,
  handleColumnColorChange,
  handleRemoveColumn,
  boardName,
  boardNameError,
  isPending,
  modalTitle,
  actionName,
  pendingActionName,
  createError,
  saveError,
  columnInputs,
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
      <form onSubmit={handleSubmit} noValidate className="flex flex-col">
        <label
          htmlFor="board-name"
          className={`${boardNameError ? 'text-red' : 'text-foreground'} text-heading-s mb-2 font-bold transition-colors`}
        >
          Board Name
        </label>
        <div className="relative mb-6">
          <input
            onChange={handleBoardNameChange}
            value={boardName}
            aria-invalid={!!boardNameError}
            aria-describedby={!!boardNameError ? 'board-name-error' : undefined}
            type="text"
            id="board-name"
            placeholder="e.g. Web Design"
            required
            className={`placeholder:text-body-l text-body-l placeholder:text-foreground/25 w-full rounded-sm px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium ${boardNameError ? 'border-red hover:border-red focus-visible:border-red border' : 'border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple border'}`}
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
        <fieldset className={`${createError || saveError ? 'mb-3' : 'mb-6'}`}>
          <legend className="text-heading-s mb-2 font-bold">
            Board Columns
          </legend>

          <ul className="mb-3 flex flex-col gap-3">
            {columnInputs.map(({ clientId, name, color, error }) => (
              <li key={clientId} className="flex items-center">
                <label
                  title="Choose column color"
                  className="relative mr-2 size-6 shrink-0 cursor-pointer"
                >
                  <input
                    type="color"
                    value={color}
                    onChange={(e) =>
                      handleColumnColorChange(clientId, e.target.value)
                    }
                    aria-label={`Choose column color for ${name}`}
                    className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                  <div
                    className="peer-focus-visible:ring-main-purple outline-medium-gray peer-focus-visible:outline-main-purple size-6 rounded-full outline-1 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4"
                    style={{ backgroundColor: color }}
                  />
                </label>
                <label className="relative mr-4 w-full">
                  <input
                    type="text"
                    placeholder="Add column here"
                    value={name}
                    aria-invalid={!!error}
                    aria-describedby={
                      error ? `column-error-${clientId}` : undefined
                    }
                    onChange={(e) =>
                      handleColumnNameChange(clientId, e.target.value)
                    }
                    className={`${error ? 'border-red hover:border-red focus-visible:border-red' : 'border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple'} text-body-l placeholder:text-body-l placeholder:text-foreground/25 w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium`}
                  />
                  {error && (
                    <span
                      id={`column-error-${clientId}`}
                      role="alert"
                      className="text-red text-body-l absolute top-2 right-4 font-medium"
                    >
                      Can&apos;t be empty
                    </span>
                  )}
                </label>
                <button
                  type="button"
                  aria-label="Remove column"
                  onClick={() => handleRemoveColumn(clientId)}
                  disabled={isPending || columnInputs.length === 1}
                  className="text-medium-gray hover:text-red focus-visible:text-red disabled:text-medium-gray disabled:focus-visible:text-medium-gray ml-auto cursor-pointer transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-30"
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
            ))}
          </ul>

          <button
            type="button"
            disabled={isPending}
            onClick={handleAddNewColumn}
            className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-background-button-secondary hover:bg-background-button-secondary-hover text-main-purple text-body-l focus-visible:outline-main-purple w-full cursor-pointer rounded-[20px] p-2 font-bold outline-offset-4 outline-transparent transition-colors disabled:cursor-not-allowed disabled:text-white"
          >
            + Add New Column
          </button>
        </fieldset>
        {createError && (
          <p
            role="alert"
            id="create-board-error"
            aria-atomic="true"
            className="text-red text-body-l bg-red/20 mb-3 flex items-center justify-start gap-2 rounded-md px-4 py-2 font-bold"
          >
            <CircleAlert size={16} aria-hidden="true" />
            {createError}
          </p>
        )}
        {saveError && (
          <p
            role="alert"
            id="save-board-error"
            aria-atomic="true"
            className="text-red text-body-l bg-red/20 mb-3 flex items-center justify-start gap-2 rounded-md px-4 py-2 font-bold"
          >
            <CircleAlert size={16} aria-hidden="true" />
            {saveError}
          </p>
        )}
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          aria-describedby={
            createError
              ? 'create-board-error'
              : saveError
                ? 'save-board-error'
                : undefined
          }
          className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-main-purple hover:bg-main-purple-hover text-body-l focus-visible:outline-main-purple w-full cursor-pointer rounded-[20px] p-2 font-bold text-white outline-offset-4 outline-transparent transition-colors disabled:cursor-not-allowed"
        >
          {isPending ? pendingActionName : actionName}
        </button>
      </form>
    </dialog>
  );
}
