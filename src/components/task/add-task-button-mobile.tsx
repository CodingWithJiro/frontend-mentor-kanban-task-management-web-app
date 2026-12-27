import Image from 'next/image';
import useAddTaskButtonMobile from '@/hooks/use-add-task-button-mobile';

export default function AddTaskButtonMobile() {
  const { isDisabled } = useAddTaskButtonMobile();

  return (
    <button
      type="button"
      aria-label="Add task to this board."
      disabled={isDisabled}
      className="bg-main-purple focus-visible:outline-main-purple hover:bg-main-purple-hover disabled:hover:bg-main-purple cursor-pointer rounded-3xl px-4.5 py-2.5 opacity-100 outline-offset-4 outline-transparent transition-colors focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-25"
    >
      <Image
        src="/icons/icon-add-task-mobile.svg"
        width={12}
        height={12}
        alt=""
      />
    </button>
  );
}
