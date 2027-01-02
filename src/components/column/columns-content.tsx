import useColumns from '@/hooks/use-columns';
import EmptyColumn from './empty-column';
import ColumnItem from './column-item';

interface ColumnsContentProps {
  selectedBoardId: number;
}

export default function ColumnsContent({
  selectedBoardId,
}: ColumnsContentProps) {
  const { data: columns } = useColumns(selectedBoardId);
  const hasNoColumns = columns?.length === 0;

  return (
    <section className="h-full overflow-auto">
      {hasNoColumns && <EmptyColumn />}
      {columns && !hasNoColumns && (
        <ul className="flex min-h-full items-stretch gap-6 py-6 pl-4">
          {columns.map(({ id, name, color }) => {
            return (
              <ColumnItem
                key={id}
                name={name}
                color={color}
                boardId={selectedBoardId}
                columnId={id}
              />
            );
          })}
          <li aria-hidden="true" className="-ml-6 w-4 shrink-0" />
        </ul>
      )}
    </section>
  );
}
