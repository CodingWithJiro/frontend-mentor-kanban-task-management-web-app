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

  return {
    taskTitle,
    taskDescription,
    handleTaskTitleChange,
    handleTaskDescriptionChange,
  };
}
