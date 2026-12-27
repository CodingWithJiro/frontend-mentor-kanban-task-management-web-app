import { Ref } from 'react';
import CloseButton from '../ui/close-button';

interface TaskModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  modalTitle: string;
  handleCloseModal: () => void;
}

export default function TaskModal({
  dialogRef,
  modalTitle,
  handleCloseModal,
}: TaskModalProps) {
  return (
    <dialog
      ref={dialogRef}
      closedby="none"
      className="bg-background-modal fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 transition-colors backdrop:bg-black/50 md:p-8"
    >
      <CloseButton onClick={handleCloseModal} />
      <h2 className="text-heading-l mb-6 font-bold">{modalTitle}</h2>
      <form noValidate className="flex flex-col">
        <label htmlFor="task-title" className="text-heading-s mb-2 font-bold">
          Title
        </label>
        <input
          type="text"
          id="task-title"
          required
          placeholder="e.g. Start doomsday"
          className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple mb-6 w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
        />
        <label
          htmlFor="task-description"
          className="text-heading-s mb-2 font-bold"
        >
          Description
        </label>
        <textarea
          id="task-description"
          placeholder="e.g. New mask. Same task. New mask. Same task. New mask. Same task. New mask. Same task."
          className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple mb-6 min-h-28 w-full resize-y rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
        />
        <fieldset>
          <legend className="text-heading-s mb-2 font-bold">Subtasks</legend>
          <ul className="mb-3">
            <li>
              <label>
                <input
                  type="text"
                  placeholder="e.g. Doom must take a boom boom."
                  className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
                />
              </label>
            </li>
          </ul>
          <button
            type="button"
            className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-background-button-secondary hover:bg-background-button-secondary-hover text-main-purple text-body-l focus-visible:outline-main-purple mb-6 w-full cursor-pointer rounded-[20px] p-2 font-bold outline-offset-4 outline-transparent transition-colors disabled:cursor-not-allowed disabled:text-white"
          >
            + Add New Subtask
          </button>
        </fieldset>
        <label htmlFor="task-status" className="text-heading-s mb-2 font-bold">
          Status
        </label>
        <select className="text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple mb-6 w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none">
          <option value="status-value">Todo</option>
          <option value="status-value">Doing</option>
          <option value="status-value">Done</option>
        </select>
        <button
          type="button"
          className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-main-purple hover:bg-main-purple-hover text-body-l focus-visible:outline-main-purple w-full cursor-pointer rounded-[20px] p-2 font-bold text-white outline-offset-4 outline-transparent transition-colors disabled:cursor-not-allowed"
        >
          Create Task
        </button>
      </form>
    </dialog>
  );
}
