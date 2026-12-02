import { logoutAccount } from '@/services/auth.service';
import { useAuthStore } from '@/stores/auth.store';
import { useBoardStore } from '@/stores/board.store';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function useSwitchAccountButton() {
  const [isSwitching, setIsSwitching] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const updateAuth = useAuthStore((state) => state.updateAuth);
  const router = useRouter();
  const queryClient = useQueryClient();
  const setSelectedBoardId = useBoardStore((state) => state.setSelectedBoardId);

  useEffect(() => {
    if (!errorMessage) return;
    const timeout = setTimeout(() => {
      setErrorMessage(null);
    }, 2000);
    return () => clearTimeout(timeout);
  }, [errorMessage]);

  const handleSwitchAccount = async () => {
    setIsSwitching(true);
    setErrorMessage(null);
    try {
      await logoutAccount();
      updateAuth(null, null);
      queryClient.removeQueries({
        queryKey: ['boards'],
      });
      setSelectedBoardId(null);
      router.push('/login');
    } catch {
      setErrorMessage('Switching failed. Please try again.');
    } finally {
      setIsSwitching(false);
    }
  };

  return { isSwitching, errorMessage, handleSwitchAccount };
}
