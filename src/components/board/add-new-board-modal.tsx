import { ChangeEvent, Ref, useState } from 'react';
import CloseButton from '../ui/close-button';
import useCreateBoard from '@/hooks/use-create-board';

interface AddNewBoardModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  handleCloseAddNewBoardModal: () => void;
}

export default function AddNewBoardModal({
  dialogRef,
  handleCloseAddNewBoardModal,
}: AddNewBoardModalProps) {
  const { mutate } = useCreateBoard();
  const [boardName, setBoardName] = useState('');

  const handleCreateNewBoardClick = () => {};
  const handleBoardNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBoardName(e.target.value);
  };

  return (
    <dialog
      className="bg-background-modal fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 transition-colors backdrop:bg-black/50 md:p-8"
      ref={dialogRef}
      closedby="none"
    >
      <CloseButton onClick={handleCloseAddNewBoardModal} />
      <h2 className="text-heading-l mb-6 font-bold">Add New Board</h2>
      <form className="flex flex-col">
        <label htmlFor="name" className="text-heading-s mb-2 font-bold">
          Board Name
        </label>
        <input
          className="border-medium-gray/25 placeholder:text-body-l text-body-l mb-6 rounded-sm border px-4 py-2 font-medium placeholder:font-medium placeholder:text-white/25"
          onChange={handleBoardNameChange}
          value={boardName}
          type="text"
          id="name"
          placeholder="e.g. Web Design"
        />
        <fieldset className="mb-6">
          <legend className="text-heading-s mb-2 font-bold">
            Board Columns
          </legend>

          <ul className="mb-3 flex flex-col gap-3">
            <li className="flex justify-between gap-4">
              <input
                className="border-medium-gray/25 text-body-l w-full rounded-sm border px-4 py-2 font-medium"
                type="text"
                aria-label="Todo"
                value="Todo"
              />
              <button type="button" className="text-medium-gray cursor-pointer">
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
                className="border-medium-gray/25 text-body-l w-full rounded-sm border px-4 py-2 font-medium"
                type="text"
                aria-label="Doing"
                value="Doing"
              />
              <button type="button" className="text-medium-gray cursor-pointer">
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
            className="bg-background-button-secondary text-main-purple text-body-l w-full cursor-pointer rounded-[20px] p-2 font-bold"
            type="button"
          >
            + Add New Column
          </button>
        </fieldset>
        <button
          className="bg-main-purple text-body-l w-full cursor-pointer rounded-[20px] p-2 font-bold"
          onClick={handleCreateNewBoardClick}
          type="button"
        >
          Create New Board
        </button>
      </form>
    </dialog>
  );
}
