import useColumns from '@/hooks/use-columns';

interface ColumnsContentProps {
  selectedBoardId: number;
}

export default function ColumnsContent({
  selectedBoardId,
}: ColumnsContentProps) {
  const { data: columns } = useColumns(selectedBoardId);
  const hasNoColumns = columns?.length === 0;

  return (
    <section>
      {hasNoColumns && (
        <>
          <p>This board is empty. Create a new column to get started.</p>
          <button type="button">+Add New Column</button>
        </>
      )}
      {columns &&
        columns.map(({ id, name, color }) => {
          return <li key={id}>{`${name} - ${color}`}</li>;
        })}
    </section>
  );
}
