import { useEffect, useRef, useState } from 'react';
import { useBoardStore } from '@/stores/board.store';
import useColumns from './use-columns';

export default function useAddTaskButtonMobile() {
  const selectedBoardId = useBoardStore((state) => state.selectedBoardId);
  const [isOpen, setIsOpen] = useState(false);
  const { data: columns } = useColumns(selectedBoardId ?? 0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const isDisabled = !columns?.length;

  const handleOpenModal = () => {
    setIsOpen(true);
  };
  const handleCloseModal = () => {
    setIsOpen(false);
  };

  return {
    isDisabled,
    isOpen,
    dialogRef,
    selectedBoardId,
    columns,
    handleOpenModal,
    handleCloseModal,
  };
}
