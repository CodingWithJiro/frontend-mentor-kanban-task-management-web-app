import useTasks from '@/hooks/use-tasks';
import TaskItem from '../task/task-item';

interface ColumnItemProps {
  name: string;
  color: string;
  boardId: number;
  columnId: number;
}

export default function ColumnItem({
  name,
  color,
  boardId,
  columnId,
}: ColumnItemProps) {
  const { data: tasks } = useTasks(boardId, columnId);

  return (
    <li className="w-full max-w-70 shrink-0">
      {tasks && (
        <section>
          <header className="mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              style={{ backgroundColor: color }}
              className="size-3.75 shrink-0 rounded-full"
            />
            <h3
              title={`${name} (${tasks.length})`}
              className="text-heading-s text-medium-gray tracking-heading-s truncate font-bold uppercase"
            >
              {`${name} (${tasks.length})`}
            </h3>
          </header>
          <ul className="flex flex-col gap-5">
            {tasks.map(({ id, title }) => (
              <TaskItem
                key={id}
                title={title}
                boardId={boardId}
                columnId={columnId}
                taskId={id}
              />
            ))}
          </ul>
        </section>
      )}
    </li>
  );
}
