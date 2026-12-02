import useBoards from '@/hooks/use-boards';
import { useBoardStore } from '@/stores/board.store';
import { useEffect } from 'react';
import { FolderOpenDot, RefreshCw } from 'lucide-react';
import Skeleton from '../ui/skeleton';

export default function AllBoardList() {
  const { data, isLoading, isError, refetch } = useBoards();
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  useEffect(() => {
    if (!data?.length) return;
    const selectedBoardExists = data.some(({ id }) => id === selectedBoardId);
    if (!selectedBoardExists) setSelectedBoardId(data[0].id);
  }, [data, selectedBoardId, setSelectedBoardId]);

  const handleClick = (id: number) => {
    setSelectedBoardId(id);
  };

  const hasNoBoards = data?.length === 0;
  const hasBoards = data && data.length > 0;
  const totalBoards = !data ? '' : `(${data.length})`;

  return (
    <>
      <h2 className="text-heading-s text-medium-gray tracking-heading-s mb-5 font-bold uppercase">{`All Boards ${totalBoards}`}</h2>

      <ul className="custom-scrollbar -ml-6 flex max-h-80 flex-col overflow-y-auto">
        {isLoading && (
          <li>
            <div className="text-heading-m flex w-full items-center justify-start gap-3 rounded-r-full px-6 py-3.5 font-bold">
              <span className="sr-only">Loading boards</span>
              <Skeleton className="size-4 rounded-sm" />
              <Skeleton className="h-4 w-28" />
            </div>
          </li>
        )}
        {isError && !data && (
          <li>
            <div className="text-heading-m flex w-full items-center justify-between gap-3 rounded-r-full px-6 py-3.5 font-bold">
              <div className="text-red flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => refetch()}
                  aria-label="Retry loading boards."
                  title="Retry"
                  className="text-medium-gray hover:text-main-purple cursor-pointer"
                >
                  <RefreshCw size={18} aria-hidden="true" />
                </button>
                Loading failed
              </div>
            </div>
          </li>
        )}
        {hasNoBoards && (
          <li className="text-medium-gray text-heading-m flex w-full gap-3 rounded-r-full px-6 py-3.5 font-bold">
            <FolderOpenDot size={18} aria-hidden="true" />
            No boards found
          </li>
        )}
        {hasBoards &&
          data.map(({ id, name }) => {
            const isSelected = id === selectedBoardId;

            return (
              <li key={id}>
                <button
                  className={`text-heading-m focus-visible:outline-main-purple flex w-full cursor-pointer items-center justify-start gap-3 rounded-r-full px-6 py-3.5 font-bold -outline-offset-2 outline-transparent transition-colors focus-visible:outline-2 ${isSelected ? 'bg-main-purple text-white' : 'text-medium-gray hover:text-main-purple hover:bg-background-board-item-hover focus-visible:bg-background-board-item-hover focus-visible:text-main-purple'}`}
                  type="button"
                  title={name}
                  aria-label={`Select ${name} board.`}
                  aria-pressed={isSelected}
                  onClick={() => handleClick(id)}
                >
                  <svg
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 2.889A2.889 2.889 0 0 1 2.889 0H13.11A2.889 2.889 0 0 1 16 2.889V13.11A2.888 2.888 0 0 1 13.111 16H2.89A2.889 2.889 0 0 1 0 13.111V2.89Zm1.333 5.555v4.667c0 .859.697 1.556 1.556 1.556h6.889V8.444H1.333Zm8.445-1.333V1.333h-6.89A1.556 1.556 0 0 0 1.334 2.89V7.11h8.445Zm4.889-1.333H11.11v4.444h3.556V5.778Zm0 5.778H11.11v3.11h2a1.556 1.556 0 0 0 1.556-1.555v-1.555Zm0-7.112V2.89a1.555 1.555 0 0 0-1.556-1.556h-2v3.111h3.556Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="max-w-40 truncate">{name}</span>
                </button>
              </li>
            );
          })}
      </ul>
    </>
  );
}
