import type { ColumnInput } from '@/types/column.type';
import { useSortable } from '@dnd-kit/react/sortable';
import { GripVertical } from 'lucide-react';

interface SortableColumnModalListProps {
  clientId: string;
  index: number;
  name: string;
  color: string;
  error: string | undefined;
  isPending: boolean;
  columnInputs: ColumnInput[];
  handleColumnNameChange: (targetId: string, inputValue: string) => void;
  handleColumnColorChange: (targetId: string, inputValue: string) => void;
  handleRemoveColumn: (targetId: string) => void;
}

export default function SortableColumnModalList({
  clientId,
  index,
  name,
  color,
  error,
  isPending,
  columnInputs,
  handleColumnNameChange,
  handleRemoveColumn,
  handleColumnColorChange,
}: SortableColumnModalListProps) {
  const { ref, handleRef, isDragging } = useSortable({ id: clientId, index });

  return (
    <li
      ref={ref}
      className={`${isDragging ? 'opacity-50' : 'opacity-100'} relative flex items-center`}
    >
      <button
        ref={handleRef}
        type="button"
        aria-label={`Reorder ${name || 'column'}`}
        className="text-medium-gray/50 focus-visible:outline-main-purple hover:text-drag-handle-hover focus-visible:text-drag-handle-hover absolute top-1/2 -left-6 -translate-y-1/2 cursor-grab touch-none rounded-full p-0.5 transition-colors focus-visible:outline-2 active:cursor-grabbing active:text-white md:-left-7"
      >
        <GripVertical size={18} />
      </button>
      <label
        title="Choose column color"
        className="relative mr-2 size-6 shrink-0 cursor-pointer"
      >
        <input
          type="color"
          value={color}
          onChange={(e) => handleColumnColorChange(clientId, e.target.value)}
          aria-label={`Choose column color for ${name}`}
          className="peer absolute inset-0 size-full cursor-pointer opacity-0"
        />
        <div
          className="peer-focus-visible:ring-main-purple outline-medium-gray peer-focus-visible:outline-main-purple size-6 rounded-full outline-1 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4"
          style={{ backgroundColor: color }}
        />
      </label>
      <label className="relative mr-4 w-full">
        <input
          type="text"
          placeholder="e.g. Todo"
          value={name}
          aria-invalid={!!error}
          aria-describedby={error ? `column-error-${clientId}` : undefined}
          onChange={(e) => handleColumnNameChange(clientId, e.target.value)}
          className={`${error ? 'border-red hover:border-red focus-visible:border-red' : 'border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple'} text-body-l placeholder:text-body-l placeholder:text-foreground/25 w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium`}
        />
        {error && (
          <span
            id={`column-error-${clientId}`}
            role="alert"
            className="text-red text-body-l absolute top-2 right-4 font-medium"
          >
            Can&apos;t be empty
          </span>
        )}
      </label>
      <button
        type="button"
        aria-label="Remove column"
        onClick={() => handleRemoveColumn(clientId)}
        disabled={isPending || columnInputs.length === 1}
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
