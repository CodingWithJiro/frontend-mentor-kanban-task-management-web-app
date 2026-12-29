import { useSortable } from '@dnd-kit/react/sortable';
import { GripVertical } from 'lucide-react';
import { ChangeEvent } from 'react';

interface SortableSubtaskModalListProps {
  title: string;
  clientId: string;
  index: number;
  handleSubtaskInputChange: (
    e: ChangeEvent<HTMLInputElement>,
    targetId: string,
  ) => void;
  handleRemoveSubtask: (targetId: string) => void;
}

export default function SortableSubtaskModalList({
  title,
  clientId,
  index,
  handleSubtaskInputChange,
  handleRemoveSubtask,
}: SortableSubtaskModalListProps) {
  const { ref, handleRef, isDragging } = useSortable({ id: clientId, index });

  return (
    <li
      ref={ref}
      className={`${isDragging ? 'opacity-50' : 'opacity-100'} relative flex items-center`}
    >
      <button
        ref={handleRef}
        type="button"
        aria-label={`Reorder ${title || 'subtask'}`}
        className="text-medium-gray/50 focus-visible:outline-main-purple hover:text-drag-handle-hover focus-visible:text-drag-handle-hover absolute top-1/2 -left-6 -translate-y-1/2 cursor-grab touch-none rounded-full p-0.5 transition-colors focus-visible:outline-2 active:cursor-grabbing active:text-white md:-left-7"
      >
        <GripVertical size={18} />
      </button>
      <label className="mr-4 w-full">
        <input
          type="text"
          value={title}
          onChange={(e) => handleSubtaskInputChange(e, clientId)}
          placeholder="e.g. Doom must take a boom boom."
          className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
        />
      </label>
      <button
        type="button"
        aria-label={`Remove ${title || 'subtask'}`}
        onClick={() => handleRemoveSubtask(clientId)}
        className="text-medium-gray hover:text-red focus-visible:text-red disabled:text-medium-gray disabled:focus-visible:text-medium-gray ml-auto cursor-pointer transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-30"
      >
        <svg
          width="14.85"
          height="14.85"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g fill="currentColor" fillRule="evenodd">
            <path d="m12.728 0 2.122 2.122L2.122 14.85 0 12.728z" />
            <path d="M0 2.122 2.122 0 14.85 12.728l-2.122 2.122z" />
          </g>
        </svg>
      </button>
    </li>
  );
}
