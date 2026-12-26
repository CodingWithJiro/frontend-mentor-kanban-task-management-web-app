import useAllBoardList from '@/hooks/use-all-board-list';
import { DragDropProvider } from '@dnd-kit/react';
import { RefreshCw, FolderOpenDot } from 'lucide-react';
import Skeleton from '../ui/skeleton';
import BoardItem from './board-item';

export default function AllBoardList() {
  const {
    data,
    isLoading,
    isError,
    refetch,
    hasNoBoards,
    hasBoards,
    totalBoards,
    selectedBoardId,
    handleClick,
    handleDragEnd,
  } = useAllBoardList();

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
        <DragDropProvider onDragEnd={handleDragEnd}>
          {data &&
            hasBoards &&
            data.map(({ id, name }, index) => {
              const isSelected = id === selectedBoardId;
              return (
                <BoardItem
                  key={id}
                  id={id}
                  name={name}
                  index={index}
                  handleClick={handleClick}
                  isSelected={isSelected}
                />
              );
            })}
        </DragDropProvider>
      </ul>
    </>
  );
}
