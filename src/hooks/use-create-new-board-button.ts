import { useEffect, useRef, useState } from 'react';

export default function useCreateNewBoardButton() {
  const [isOpen, setIsOpen] = useState(false);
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

  const handleOpenAddNewBoardModal = () => {
    setIsOpen(true);
  };
  const handleCloseAddNewBoardModal = () => {
    setIsOpen(false);
  };

  return {
    dialogRef,
    handleOpenAddNewBoardModal,
    handleCloseAddNewBoardModal,
  };
}
