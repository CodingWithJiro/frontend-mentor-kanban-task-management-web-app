import type { ChangeEvent, SubmitEvent } from 'react';
import type { SubtaskInput } from '@/types/subtask.type';
import type { DragEndEvent } from '@dnd-kit/react';
import type { Column } from '@/types/column.type';
import { createTaskWithSubtasksSchema } from '../../shared/schemas/create-task-with-subtasks.schema';
import { isSortable } from '@dnd-kit/react/sortable';
import { useState } from 'react';
import useCreateTaskWithSubtasks from './use-create-task-with-subtasks';

export default function useAddNewTaskModal(
  boardId: number,
  columns: Column[],
  handleCloseModal: () => void,
) {
  const { mutate, isPending } = useCreateTaskWithSubtasks();
  const [selectedColumnId, setSelectedColumnId] = useState(
    String(columns[0].id),
  );
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskTitleError, setTaskTitleError] = useState('');
  const [createError, setCreateError] = useState('');
  const [subtaskInputs, setSubtaskInputs] = useState<SubtaskInput[]>([
    {
      clientId: crypto.randomUUID(),
      title: '',
      isCompleted: false,
    },
  ]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationResult = createTaskWithSubtasksSchema.safeParse({
      title: taskTitle,
      description: taskDescription,
      subtasks: subtaskInputs,
    });
    if (!validationResult.success) {
      const issues = validationResult.error.issues;
      for (const issue of issues) {
        const isTaskTitleError = issue.path[0] === 'title';
        const isSubtasksError = issue.path[0] === 'subtasks';
        if (isTaskTitleError) setTaskTitleError(issue.message);
        if (isSubtasksError) {
          const subtaskIndex = issue.path[1];
          setSubtaskInputs((prev) => {
            return prev.map((subtask, index) => {
              const isTargetSubtask = index === subtaskIndex;
              return isTargetSubtask
                ? { ...subtask, error: issue.message }
                : subtask;
            });
          });
        }
      }
      return;
    }
    mutate(
      {
        boardId,
        columnId: +selectedColumnId,
        data: validationResult.data,
      },
      {
        onSuccess: ({ task, subtasks }) => {
          console.log('TASK:', task);
          console.log('SUBTASKS:', subtasks);
          setTaskTitle('');
          setTaskDescription('');
          setTaskTitleError('');
          setCreateError('');
          setSelectedColumnId(String(columns[0].id));
          setSubtaskInputs([
            {
              clientId: crypto.randomUUID(),
              title: '',
              isCompleted: false,
            },
          ]);
          handleCloseModal();
        },
        onError: (error) => {
          console.log('ERROR!', error.message);
          setCreateError(error.message || 'Something went wrong.');
        },
      },
    );
  };
  const handleTaskTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTaskTitleError('');
    setCreateError('');
    setTaskTitle(e.target.value);
  };
  const handleTaskDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setCreateError('');
    setTaskDescription(e.target.value);
  };
  const handleSubtaskInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    targetId: string,
  ) => {
    setCreateError('');
    setSubtaskInputs((prev) =>
      prev.map((subtask) => {
        const isTargetSubtask = subtask.clientId === targetId;
        return isTargetSubtask
          ? { ...subtask, title: e.target.value, error: undefined }
          : subtask;
      }),
    );
  };
  const handleAddNewSubtask = () => {
    setCreateError('');
    setSubtaskInputs((prev) => [
      ...prev,
      {
        clientId: crypto.randomUUID(),
        title: '',
        isCompleted: false,
      },
    ]);
  };
  const handleRemoveSubtask = (targetId: string) => {
    setCreateError('');
    setSubtaskInputs((prev) =>
      prev.filter((subtask) => {
        const isTargetSubtask = subtask.clientId === targetId;
        return !isTargetSubtask;
      }),
    );
  };
  const handleDragEnd = (e: DragEndEvent) => {
    if (e.canceled) return;
    const { source } = e.operation;
    if (!source) return;
    if (isSortable(source)) {
      const { initialIndex, index } = source;
      if (initialIndex === index) return;
      setSubtaskInputs((prev) => {
        const subtaskInputsUpdated = [...prev];
        const [movedSubtask] = subtaskInputsUpdated.splice(initialIndex, 1);
        subtaskInputsUpdated.splice(index, 0, movedSubtask);
        return subtaskInputsUpdated;
      });
    }
  };
  const handleSelectColumn = (value: string) => {
    setCreateError('');
    setSelectedColumnId(value);
  };
  const handleClose = () => {
    setTaskTitle('');
    setTaskDescription('');
    setTaskTitleError('');
    setCreateError('');
    setSelectedColumnId(String(columns[0].id));
    setSubtaskInputs([
      {
        clientId: crypto.randomUUID(),
        title: '',
        isCompleted: false,
      },
    ]);
    handleCloseModal();
  };

  return {
    taskTitle,
    taskDescription,
    subtaskInputs,
    selectedColumnId,
    taskTitleError,
    createError,
    isPending,
    handleSubmit,
    handleTaskTitleChange,
    handleTaskDescriptionChange,
    handleSubtaskInputChange,
    handleAddNewSubtask,
    handleRemoveSubtask,
    handleDragEnd,
    handleSelectColumn,
    handleClose,
  };
}
