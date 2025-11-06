import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

import { ROUTES, UNPROTECTED_ROUTES } from '@/constants/routes';
import { getUserToken } from './cookieService';

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    Authorization: `Bearer ${getUserToken()}`,
  },
});

api.interceptors.request.use((config) => {
  const updatedConfig = { ...config };
  const currentUrl = updatedConfig.url as string;
  const authToken = getUserToken();
  const isProtected = !UNPROTECTED_ROUTES.includes(currentUrl);

  if (isProtected && !currentUrl.startsWith('/api/')) {
    updatedConfig.url = `/api/${currentUrl}`;
  }

  if (authToken) {
    try {
      jwtDecode(authToken);
      updatedConfig.headers.Authorization = `Bearer ${authToken}`;
    } catch {
      window.location.href = ROUTES.LOGIN;
    }
  }

  if (isProtected && !authToken) {
    return Promise.reject(new axios.Cancel('Authentication token not found.'));
  }

  return updatedConfig;
});

export const fetcher = async <T, R>(
  method: string,
  url: string,
  data?: T
): Promise<R> => {
  try {
    const response = await api({
      method,
      url,
      data: data || undefined,
    });

    return response.data;
  } catch (error: any) {
    if (error.response) {
      const errorMessage =
        error.response.data.message || 'Authentication failed.';
      throw new Error(errorMessage);
    }

    throw new Error(error.message || 'An unexpected network error occurred.');
  }
};
