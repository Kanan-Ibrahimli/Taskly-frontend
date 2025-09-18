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
  if (UNPROTECTED_ROUTES.includes(config.url as string)) {
    return config;
  }

  const authToken = getUserToken();
  const updatedConfig = { ...config };

  if (authToken && jwtDecode(authToken)) {
    try {
      updatedConfig.headers.Authorization = `Bearer ${authToken}`;
      return updatedConfig;
    } catch {
      window.location.href = ROUTES.LOGIN;
    }
  }
  return Promise.reject(new axios.Cancel('Authentication token not found.'));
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
    throw new Error(error.response.data);
  }
};
