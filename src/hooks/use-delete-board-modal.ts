import { useEffect, useRef } from 'react';
import useDeleteBoard from './use-delete-board';

export default function useDeleteBoardModal(
  selectedBoardId: number,
  handleCloseDeleteBoardModal: () => void,
) {
  const { mutate, isPending, error } = useDeleteBoard();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  const handleDelete = () => {
    mutate(selectedBoardId, {
      onSuccess: () => {
        handleCloseDeleteBoardModal();
      },
    });
  };

  return { handleDelete, isPending, dialogRef, error };
}
