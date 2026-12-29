import type { SubtaskInput } from '@/types/subtask.type';
import { DragDropProvider, type DragEndEvent } from '@dnd-kit/react';
import { ChangeEvent, Ref } from 'react';
import * as Select from '@radix-ui/react-select';
import CloseButton from '../ui/close-button';
import SortableSubtaskModalList from '../subtask/sortable-subtask-modal-list';
import Image from 'next/image';

interface TaskModalProps {
  dialogRef: Ref<HTMLDialogElement | null>;
  modalTitle: string;
  taskTitle: string;
  taskDescription: string;
  subtaskInputs: SubtaskInput[];
  handleTaskTitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleTaskDescriptionChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubtaskInputChange: (
    e: ChangeEvent<HTMLInputElement>,
    targetId: string,
  ) => void;
  handleAddNewSubtask: () => void;
  handleRemoveSubtask: (targetId: string) => void;
  handleDragEnd: (e: DragEndEvent) => void;
  handleCloseModal: () => void;
}

export default function TaskModal({
  dialogRef,
  modalTitle,
  taskTitle,
  taskDescription,
  subtaskInputs,
  handleTaskTitleChange,
  handleTaskDescriptionChange,
  handleSubtaskInputChange,
  handleAddNewSubtask,
  handleRemoveSubtask,
  handleDragEnd,
  handleCloseModal,
}: TaskModalProps) {
  const sampleColumns = [
    { id: 1, name: 'Todo' },
    { id: 2, name: 'In Progress' },
    { id: 3, name: 'Done' },
    { id: 4, name: 'Done' },
    { id: 5, name: 'Done' },
    { id: 6, name: 'Done' },
    { id: 7, name: 'Done' },
    { id: 8, name: 'Done' },
    { id: 9, name: 'Done' },
    { id: 10, name: 'Done' },
    { id: 11, name: 'Done' },
    { id: 12, name: 'Done' },
    { id: 13, name: 'Done' },
    { id: 14, name: 'Done' },
    { id: 15, name: 'Done' },
    { id: 16, name: 'Done' },
    { id: 17, name: 'Done' },
    { id: 18, name: 'Done' },
    { id: 19, name: 'Done' },
  ];

  return (
    <dialog
      ref={dialogRef}
      closedby="none"
      className="bg-background-modal fixed top-1/2 left-1/2 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2 rounded-md p-6 transition-colors backdrop:bg-black/50 md:p-8"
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
          value={taskTitle}
          onChange={(e) => handleTaskTitleChange(e)}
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
          value={taskDescription}
          onChange={(e) => handleTaskDescriptionChange(e)}
          className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple mb-6 min-h-28 w-full resize-y rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
        />
        <fieldset>
          <legend className="text-heading-s mb-2 font-bold">Subtasks</legend>
          <DragDropProvider onDragEnd={handleDragEnd}>
            <ul className="mb-3 flex flex-col gap-3">
              {subtaskInputs.map(({ clientId, title }, index) => (
                <SortableSubtaskModalList
                  key={clientId}
                  title={title}
                  index={index}
                  clientId={clientId}
                  handleSubtaskInputChange={handleSubtaskInputChange}
                  handleRemoveSubtask={handleRemoveSubtask}
                />
              ))}
            </ul>
          </DragDropProvider>
          <button
            type="button"
            onClick={handleAddNewSubtask}
            className="disabled:bg-medium-gray disabled:hover:bg-medium-gray bg-background-button-secondary hover:bg-background-button-secondary-hover text-main-purple text-body-l focus-visible:outline-main-purple mb-6 w-full cursor-pointer rounded-[20px] p-2 font-bold outline-offset-4 outline-transparent transition-colors disabled:cursor-not-allowed disabled:text-white"
          >
            + Add New Subtask
          </button>
        </fieldset>
        <label htmlFor="task-status" className="text-heading-s mb-2 font-bold">
          Status
        </label>
        <Select.Root>
          <Select.Trigger className="border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple text-body-l group mb-6 flex w-full cursor-pointer items-center justify-between rounded-sm border px-4 py-2 font-medium transition-colors outline-none">
            <Select.Value />
            <Select.Icon>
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
              {sampleColumns.map(({ id, name }) => (
                <Select.Item
                  key={id}
                  value={String(id)}
                  className="hover:text-main-purple focus-visible:text-main-purple cursor-pointer rounded-md underline-offset-4 transition-colors outline-none focus-visible:underline"
                >
                  <Select.ItemText>{name}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Root>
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
