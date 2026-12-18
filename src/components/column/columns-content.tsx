import useColumns from '@/hooks/use-columns';
import EmptyColumn from './empty-column';

interface ColumnsContentProps {
  selectedBoardId: number;
}

export default function ColumnsContent({
  selectedBoardId,
}: ColumnsContentProps) {
  const { data: columns } = useColumns(selectedBoardId);
  const hasNoColumns = columns?.length === 0;

  return (
    <section className="h-full">
      {hasNoColumns && <EmptyColumn />}
      {columns &&
        columns.map(({ id, name, color }) => {
          return <li key={id}>{`${name} - ${color}`}</li>;
        })}
    </section>
  );
}
