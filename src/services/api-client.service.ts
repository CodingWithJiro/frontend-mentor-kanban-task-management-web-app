import { API_URL } from '@/config/env';
import { useAuthStore } from '@/stores/auth.store';
import { refreshAccessToken } from './auth.service';

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const authStore = useAuthStore.getState();
  const { accessToken, updateAuth } = authStore;
  const headers = new Headers(options.headers);
  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });
  if (response.status !== 401) return response;
  let result = null;
  try {
    result = await refreshAccessToken();
  } catch (error) {
    updateAuth(null, null);
    throw error;
  }
  updateAuth(result.accessToken, result.user);
  headers.set('Authorization', `Bearer ${result.accessToken}`);
  return fetch(`${API_URL}${endpoint}`, { ...options, headers });
}
