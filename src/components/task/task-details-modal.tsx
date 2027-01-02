import { Subtask } from '@/types/subtask.type';
import { useEffect, useRef } from 'react';

interface TaskDetailsModalProps {
  title: string;
  description: string | null;
  subtasks: Subtask[];
  totalSubtasks: number | undefined;
  totalCompletedSubtasks: number | undefined;
  handleCloseTaskDetailsModal: () => void;
}

export default function TaskDetailsModal({
  title,
  description,
  subtasks,
  totalSubtasks,
  totalCompletedSubtasks,
  handleCloseTaskDetailsModal,
}: TaskDetailsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={handleCloseTaskDetailsModal}
      closedby="any"
    >
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {subtasks.length > 0 && (
        <h3>{`Subtasks (${totalCompletedSubtasks} of ${totalSubtasks})`}</h3>
      )}
      <ul>
        {subtasks.map(({ id, title, isCompleted }) => (
          <li key={id}>
            <span>{isCompleted ? '✅' : '❌'}</span>
            <span>{title}</span>
          </li>
        ))}
      </ul>
      <h3>Current Status</h3>
      <p>Select status element goes here</p>
    </dialog>
  );
}
