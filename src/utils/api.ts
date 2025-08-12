import axios from 'axios';
import { getUserToken } from './cookieService';

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    Authorization: `Bearer ${getUserToken()}`,
  },
});

api.interceptors.request.use((config) => {
  const authToken = getUserToken();
  const updatedConfig = { ...config };
  if (authToken) {
    updatedConfig.headers.Authorization = `Bearer ${authToken}`;
  }
  return updatedConfig;
});

export const fetcher = async <T>(method: string, url: string, data?: T) => {
  const response = await api({
    method,
    url,
    data: data || undefined,
  });

  return response.data;
};
