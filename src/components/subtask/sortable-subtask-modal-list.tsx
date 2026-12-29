export default function SortableSubtaskModalList() {
  return (
    <li className="flex items-center">
      <label className="mr-4 w-full">
        <input
          type="text"
          placeholder="e.g. Doom must take a boom boom."
          className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
        />
      </label>
      <button
        type="button"
        aria-label="Remove column"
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
