import type { SubtaskInput } from '@/types/subtask.type';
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

  return {
    taskTitle,
    taskDescription,
    subtaskInputs,
    handleTaskTitleChange,
    handleTaskDescriptionChange,
    handleSubtaskInputChange,
    handleAddNewSubtask,
    handleRemoveSubtask,
  };
}
