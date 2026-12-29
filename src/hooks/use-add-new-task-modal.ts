import type { SubtaskInput } from '@/types/subtask.type';
import type { DragEndEvent } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';
import { ChangeEvent, useState } from 'react';

export default function useAddNewTaskModal() {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [subtaskInputs, setSubtaskInputs] = useState<SubtaskInput[]>([
    {
      clientId: crypto.randomUUID(),
      title: '',
      isCompleted: false,
    },
  ]);

  const handleTaskTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTaskTitle(e.target.value);
  };
  const handleTaskDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setTaskDescription(e.target.value);
  };
  const handleSubtaskInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    targetId: string,
  ) => {
    setSubtaskInputs((prev) =>
      prev.map((subtask) => {
        const isTargetSubtask = subtask.clientId === targetId;
        return isTargetSubtask
          ? { ...subtask, title: e.target.value }
          : subtask;
      }),
    );
  };
  const handleAddNewSubtask = () => {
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

  return {
    taskTitle,
    taskDescription,
    subtaskInputs,
    handleTaskTitleChange,
    handleTaskDescriptionChange,
    handleSubtaskInputChange,
    handleAddNewSubtask,
    handleRemoveSubtask,
    handleDragEnd,
  };
}
