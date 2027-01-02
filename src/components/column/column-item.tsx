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
    <li className="group w-full max-w-70 shrink-0">
      {tasks && (
        <section className="flex h-full flex-1 flex-col">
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
            {tasks.map(({ id, title, description }) => (
              <TaskItem
                key={id}
                title={title}
                description={description}
                boardId={boardId}
                columnId={columnId}
                taskId={id}
              />
            ))}
            <li>
              <button
                type="button"
                className="border-foreground/50 bg-background-task-item/50 hover:border-main-purple hover:bg-background-task-item hover:text-main-purple text-heading-m text-foreground/50 focus-visible:border-main-purple focus-visible:text-main-purple flex min-h-22.5 w-full cursor-pointer items-center justify-center gap-4 rounded-lg border-2 border-dashed font-bold transition-colors outline-none lg:invisible lg:opacity-0 lg:group-focus-within:visible lg:group-focus-within:opacity-100 lg:group-hover:visible lg:group-hover:opacity-100"
              >
                + Add new task
              </button>
            </li>
          </ul>
        </section>
      )}
    </li>
  );
}
