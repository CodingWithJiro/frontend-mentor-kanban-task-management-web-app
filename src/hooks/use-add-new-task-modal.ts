import { ChangeEvent, useState } from 'react';

export default function useAddNewTaskModal() {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');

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
