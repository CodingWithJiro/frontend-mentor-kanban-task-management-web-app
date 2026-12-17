interface CloseButtonProps {
  onClick: () => void;
  isPending?: boolean;
}

export default function CloseButton({ onClick, isPending }: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isPending}
      aria-label="Close dialog"
      className="disabled:focus-visible:text-medium-gray disabled:hover:text-medium-gray focus-visible:outline-main-purple focus-visible:text-main-purple hover:text-main-purple text-medium-gray absolute top-0 right-0 scale-75 cursor-pointer rounded-full p-4 outline-transparent transition-colors focus-visible:outline-2 disabled:cursor-not-allowed disabled:focus-visible:outline-transparent"
    >
      <svg
        width="15"
        height="15"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g fill="currentColor" fillRule="evenodd">
          <path d="m12.728 0 2.122 2.122L2.122 14.85 0 12.728z" />
          <path d="M0 2.122 2.122 0 14.85 12.728l-2.122 2.122z" />
        </g>
      </svg>
    </button>
  );
}
