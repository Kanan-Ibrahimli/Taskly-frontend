import { getUserToken } from '@/utils/cookieService';
import { jwtDecode } from 'jwt-decode';

export const useUserId = () => {
  const accessToken = getUserToken();

  if (accessToken) {
    const decodedToken = jwtDecode(accessToken);
    return decodedToken?.sub;
  }

  return null;
};
