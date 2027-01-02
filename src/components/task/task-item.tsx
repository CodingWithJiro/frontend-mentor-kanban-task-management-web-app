import useSubtasks from '@/hooks/use-subtasks';

interface TaskItemProps {
  title: string;
  boardId: number;
  columnId: number;
  taskId: number;
}

export default function TaskItem({
  title,
  boardId,
  columnId,
  taskId,
}: TaskItemProps) {
  const { data: subtasks } = useSubtasks(boardId, columnId, taskId);
  const totalSubtasks = subtasks?.length;
  const totalCompletedSubtasks = subtasks?.filter(
    ({ isCompleted }) => isCompleted,
  ).length;

  return (
    <li>
      <button
        type="button"
        className="drop-shadow-task-item bg-background-task-item hover:outline-main-purple focus-visible:outline-main-purple group/task flex size-full cursor-pointer flex-col items-start gap-2 rounded-lg px-4 py-6 outline-2 outline-transparent transition-colors"
      >
        <p
          title={title}
          className="text-heading-m group-hover/task:text-task-title-hover w-full truncate text-start font-bold transition-colors"
        >
          {title}
        </p>
        {subtasks && (
          <span className="text-body-m text-medium-gray font-bold transition-colors">
            {subtasks.length > 0
              ? `${totalCompletedSubtasks} of ${totalSubtasks} subtasks`
              : 'No subtasks'}
          </span>
        )}
      </button>
    </li>
  );
}
