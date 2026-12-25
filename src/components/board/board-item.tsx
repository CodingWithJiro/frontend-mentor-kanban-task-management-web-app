import { useSortable } from '@dnd-kit/react/sortable';
import { GripVertical } from 'lucide-react';

interface BoardItemProps {
  id: number;
  name: string;
  index: number;
  isSelected: boolean;
  handleClick: (id: number) => void;
}

export default function BoardItem({
  id,
  name,
  index,
  handleClick,
  isSelected,
}: BoardItemProps) {
  const { ref, handleRef, isDragging } = useSortable({ id, index });

  return (
    <li
      ref={ref}
      className={`${isDragging ? 'opacity-50' : 'opacity-100'} relative`}
    >
      <button
        ref={handleRef}
        type="button"
        aria-label={`Reorder ${name || 'board'}`}
        className={`${isSelected ? 'text-white hover:text-white focus-visible:text-white focus-visible:outline-white' : 'text-medium-gray/50 hover:text-drag-handle-hover focus-visible:text-drag-handle-hover focus-visible:outline-main-purple'} absolute top-1/2 left-0 -translate-y-1/2 cursor-grab touch-none rounded-full p-0.5 -outline-offset-3 outline-transparent transition-colors focus-visible:outline-2 active:cursor-grabbing active:text-white`}
      >
        <GripVertical size={18} />
      </button>

      <button
        className={`text-heading-m focus-visible:outline-main-purple flex w-full cursor-pointer items-center justify-start gap-3 rounded-r-full px-6 py-3.5 font-bold -outline-offset-2 outline-transparent transition-colors focus-visible:outline-2 ${isSelected ? 'bg-main-purple text-white' : 'text-medium-gray hover:text-main-purple hover:bg-background-board-item-hover focus-visible:bg-background-board-item-hover focus-visible:text-main-purple'}`}
        type="button"
        title={name}
        aria-label={`Select ${name} board.`}
        aria-pressed={isSelected}
        onClick={() => handleClick(id)}
      >
        <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 2.889A2.889 2.889 0 0 1 2.889 0H13.11A2.889 2.889 0 0 1 16 2.889V13.11A2.888 2.888 0 0 1 13.111 16H2.89A2.889 2.889 0 0 1 0 13.111V2.89Zm1.333 5.555v4.667c0 .859.697 1.556 1.556 1.556h6.889V8.444H1.333Zm8.445-1.333V1.333h-6.89A1.556 1.556 0 0 0 1.334 2.89V7.11h8.445Zm4.889-1.333H11.11v4.444h3.556V5.778Zm0 5.778H11.11v3.11h2a1.556 1.556 0 0 0 1.556-1.555v-1.555Zm0-7.112V2.89a1.555 1.555 0 0 0-1.556-1.556h-2v3.111h3.556Z"
            fill="currentColor"
          />
        </svg>
        <span className="max-w-40 truncate">{name}</span>
      </button>
    </li>
  );
}
