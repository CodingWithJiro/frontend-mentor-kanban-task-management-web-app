export default function SortableSubtaskModalList() {
  return (
    <li>
      <label>
        <input
          type="text"
          placeholder="e.g. Doom must take a boom boom."
          className="placeholder:text-body-l placeholder:text-foreground/25 text-body-l border-medium-gray/25 hover:border-main-purple focus-visible:border-main-purple w-full rounded-sm border px-4 py-2 font-medium transition-colors outline-none placeholder:font-medium"
        />
      </label>
    </li>
  );
}
