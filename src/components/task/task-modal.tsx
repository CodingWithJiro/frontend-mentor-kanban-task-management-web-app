import type { SubtaskInput } from '@/types/subtask.type';
import type { Column } from '@/types/column.type';
import type { DragEndEvent } from '@dnd-kit/react';
import type { ChangeEvent, Ref, SubmitEvent } from 'react';
import { DragDropProvider } from '@dnd-kit/react';
import * as Select from '@radix-ui/react-select';
import CloseButton from '../ui/close-button';
import SortableSubtaskModalList from '../subtask/sortable-subtask-modal-list';
import Image from 'next/image';
import { CircleAlert } from 'lucide-react';

interface TaskModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  modalTitle: string;
  taskTitle: string;
  taskDescription: string;
  subtaskInputs: SubtaskInput[];
  columns: Column[];
  selectedColumnId: string;
  taskTitleError: string;
  createError: string;
  isPending: boolean;
  actionName: string;
  pendingActionName: string;
  handleSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  handleTaskTitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleTaskDescriptionChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubtaskInputChange: (
    e: ChangeEvent<HTMLInputElement>,
    targetId: string,
  ) => void;
  handleAddNewSubtask: () => void;
  handleRemoveSubtask: (targetId: string) => void;
  handleDragEnd: (e: DragEndEvent) => void;
  handleSelectColumn: (value: string) => void;
  handleClose: () => void;
}

export default function TaskModal({
  dialogRef,
  modalTitle,
  taskTitle,
  taskDescription,
  subtaskInputs,
  columns,
  selectedColumnId,
  taskTitleError,
  createError,
  isPending,
  actionName,
  pendingActionName,
  handleSubmit,
  handleTaskTitleChange,
  handleTaskDescriptionChange,
  handleSubtaskInputChange,
  handleAddNewSubtask,
  handleRemoveSubtask,
  handleDragEnd,
  handleSelectColumn,
  handleClose,
}: TaskModalProps) {
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="task-modal-title"
      aria-busy={isPending}
      closedby="none"
      className="bg-background-modal fixed top-1/2 left-1/2 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 transition-colors backdrop:bg-black/50 md:p-8"
    >
      <CloseButton onClick={handleClose} isPending={isPending} />
      <h2 id="task-modal-title" className="text-heading-l mb-6 font-bold">
        {modalTitle}
      </h2>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col">
        <label
          htmlFor="task-title"
          className={`${taskTitleError ? 'text-red' : 'text-foreground'} text-heading-s mb-2 font-bold transition-colors`}
        >
          Title
        </label>
        <div className="relative mb-6">
          <input
            type="text"
            id="task-title"
            value={taskTitle}
            aria-invalid={!!taskTitleError}
            aria-describedby={!!taskTitleError ? 'task-title-error' : undefined}
            onChange={(e) => handleTaskTitleChange(e)}
            required
            placeholder="e.g. Design architecture"
            className={`placeholder:text-body-l placeholder:text-foreground/25 text-body-l focus-visible:border-main-purple w-full rounded-sm px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium ${taskTitleError ? 'border-red hover:border-red focus-visible:border-red border' : 'border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple border'}`}
          />
          {taskTitleError && (
            <p
              id="task-title-error"
              role="alert"
              aria-atomic="true"
              className="text-red text-body-l absolute top-2 right-4 font-medium"
            >
              Can&apos;t be empty
            </p>
          )}
        </div>
        <label
          htmlFor="task-description"
          className="text-heading-s mb-2 font-bold"
        >
          Description
        </label>
        <textarea
          id="task-description"
          placeholder="e.g. Finalize design architecture for the web application and update the official Figma design."
          value={taskDescription}
          onChange={(e) => handleTaskDescriptionChange(e)}
          className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple mb-6 min-h-28 w-full resize-y rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
        />
        <fieldset>
          <legend className="text-heading-s mb-2 font-bold">Subtasks</legend>
          <DragDropProvider onDragEnd={handleDragEnd}>
            <ul className="mb-3 flex flex-col gap-3">
              {subtaskInputs.map(({ clientId, title, error }, index) => (
                <SortableSubtaskModalList
                  key={clientId}
                  title={title}
                  index={index}
                  clientId={clientId}
                  error={error}
                  isPending={isPending}
                  handleSubtaskInputChange={handleSubtaskInputChange}
                  handleRemoveSubtask={handleRemoveSubtask}
                />
              ))}
            </ul>
          </DragDropProvider>
          <button
            type="button"
            onClick={handleAddNewSubtask}
            disabled={isPending}
            className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-background-button-secondary hover:bg-background-button-secondary-hover text-main-purple text-body-l focus-visible:outline-main-purple mb-6 w-full cursor-pointer rounded-[20px] p-2 font-bold outline-offset-4 outline-transparent transition-colors disabled:cursor-not-allowed disabled:text-white"
          >
            + Add New Subtask
          </button>
        </fieldset>
        <label htmlFor="task-status" className="text-heading-s mb-2 font-bold">
          Status
        </label>
        <Select.Root
          value={selectedColumnId}
          onValueChange={handleSelectColumn}
        >
          <Select.Trigger
            className={`border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple text-body-l group flex w-full cursor-pointer items-center justify-between rounded-sm border px-4 py-2 font-medium transition-colors outline-none ${createError ? 'mb-3' : 'mb-6'}`}
          >
            <span className="truncate pr-4">
              <Select.Value />
            </span>
            <Select.Icon className="shrink-0">
              <Image
                src="/icons/icon-chevron-down.svg"
                width={10}
                height={7}
                alt=""
                className="group-data-[state=open]:hidden"
              />
              <Image
                src="/icons/icon-chevron-up.svg"
                width={10}
                height={7}
                alt=""
                className="hidden group-data-[state=open]:block"
              />
            </Select.Icon>
          </Select.Trigger>
          <Select.Content
            position="popper"
            side="top"
            sideOffset={8}
            className="bg-background-status-options drop-shadow-status-options w-(--radix-select-trigger-width) rounded-lg p-4"
          >
            <Select.Viewport className="text-body-l text-medium-gray flex max-h-30 flex-col gap-2 overflow-y-auto font-medium">
              {columns.map(({ id, name }) => (
                <Select.Item
                  key={id}
                  value={String(id)}
                  className="hover:text-main-purple focus-visible:text-main-purple cursor-pointer truncate rounded-md underline-offset-4 transition-colors outline-none focus-visible:underline"
                >
                  <Select.ItemText>{name}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Root>
        {createError && (
          <p
            role="alert"
            id="create-task-error"
            aria-atomic="true"
            className="text-red text-body-l bg-red/20 mb-3 flex items-center justify-start gap-2 rounded-md px-4 py-2 font-bold"
          >
            <CircleAlert size={16} aria-hidden="true" />
            {createError}
          </p>
        )}
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          aria-describedby={createError ? 'create-task-error' : undefined}
          className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-main-purple hover:bg-main-purple-hover text-body-l focus-visible:outline-main-purple w-full cursor-pointer rounded-[20px] p-2 font-bold text-white outline-offset-4 outline-transparent transition-colors disabled:cursor-not-allowed"
        >
          {isPending ? pendingActionName : actionName}
        </button>
      </form>
    </dialog>
  );
}
