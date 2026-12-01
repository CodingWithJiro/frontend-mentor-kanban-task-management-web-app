'use client';

import useAuthProvider from '@/hooks/use-auth-provider';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  useAuthProvider();
  return children;
}
