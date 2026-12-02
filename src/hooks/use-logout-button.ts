import { logoutAccount } from '@/services/auth.service';
import { useAuthStore } from '@/stores/auth.store';
import { useBoardStore } from '@/stores/board.store';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function useLogoutButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const updateAuth = useAuthStore((state) => state.updateAuth);
  const confirmDialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const queryClient = useQueryClient();
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  useEffect(() => {
    const dialog = confirmDialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleOpenConfirmModal = () => {
    setErrorMessage(null);
    setIsOpen(true);
  };
  const handleCloseConfirmModal = () => {
    setErrorMessage(null);
    setIsOpen(false);
  };
  const handleLogout = async () => {
    setIsLoggingOut(true);
    setErrorMessage(null);
    try {
      await logoutAccount();
      updateAuth(null, null);
      queryClient.removeQueries({
        queryKey: ['boards'],
      });
      setSelectedBoardId(null);
      setIsOpen(false);
      router.push('/');
    } catch {
      setErrorMessage('Failed to log out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return {
    handleLogout,
    confirmDialogRef,
    handleOpenConfirmModal,
    handleCloseConfirmModal,
    isLoggingOut,
    errorMessage,
  };
}
