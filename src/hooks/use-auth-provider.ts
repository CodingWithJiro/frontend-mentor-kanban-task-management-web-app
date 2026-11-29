import { refreshAccessToken } from '@/services/auth.service';
import { useAuthStore } from '@/stores/auth.store';
import { useEffect } from 'react';

export default function useAuthProvider() {
  const updateAuth = useAuthStore((state) => state.updateAuth);
  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);
  const setIsAuthInitialized = useAuthStore(
    (state) => state.setIsAuthInitialized,
  );

  useEffect(() => {
    const initializeAuth = async () => {
      if (isAuthInitialized) return;
      try {
        const result = await refreshAccessToken();
        updateAuth(result.accessToken, result.user);
      } catch {
        updateAuth(null, null);
      } finally {
        setIsAuthInitialized(true);
      }
    };
    initializeAuth();
  }, [isAuthInitialized, updateAuth, setIsAuthInitialized]);
}
