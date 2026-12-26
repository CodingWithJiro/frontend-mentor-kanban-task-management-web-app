interface ColumnProps {
  name: string;
  color: string;
}

export default function Column({ name, color }: ColumnProps) {
  return (
    <li className="flex w-full max-w-70 shrink-0 items-center gap-3">
      <span
        aria-hidden="true"
        style={{ backgroundColor: color }}
        className="size-3.75 shrink-0 rounded-full"
      />
      <h3 className="text-heading-s text-medium-gray truncate font-bold uppercase">
        {name}
      </h3>
    </li>
  );
}
