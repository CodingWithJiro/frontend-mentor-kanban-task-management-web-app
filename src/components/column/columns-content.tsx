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
    <section className="h-full">
      {hasNoColumns && (
        <div className="flex h-full flex-col items-center justify-center gap-6 px-4 md:gap-8">
          <p className="text-heading-l text-medium-gray text-center font-bold transition-colors">
            This board is empty. Create a new column to get started.
          </p>
          <button
            type="button"
            className="bg-main-purple text-heading-m hover:bg-main-purple-hover cursor-pointer rounded-3xl px-4.5 py-4 font-bold transition-colors"
          >
            + Add New Column
          </button>
        </div>
      )}
      {columns &&
        columns.map(({ id, name, color }) => {
          return <li key={id}>{`${name} - ${color}`}</li>;
        })}
    </section>
  );
}
