import { ChangeEvent, useState } from 'react';

export default function useAddNewTaskModal() {
  const [taskTitle, setTaskTitle] = useState('');

  const handleTaskTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTaskTitle(e.target.value);
  };

  return { taskTitle, handleTaskTitleChange };
}
