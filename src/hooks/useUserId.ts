import { jwtDecode } from 'jwt-decode';

import { getUserToken, removeUserToken } from '@/utils/cookieService';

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
