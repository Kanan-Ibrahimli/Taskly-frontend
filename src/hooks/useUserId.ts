import { getUserToken, removeUserToken } from '@/utils/cookieService';
import { jwtDecode } from 'jwt-decode';

export const useUserId = () => {
  const accessToken = getUserToken();
  if (accessToken) {
    try {
      const decodedToken = jwtDecode(accessToken);
      return decodedToken?.sub;
    } catch {
      removeUserToken();
    }
  }
  return null;
};
