import { jwtDecode, type JwtPayload } from 'jwt-decode';

import { getUserToken, removeUserToken } from '@/utils/cookieService';

interface AuthTokenPayload extends JwtPayload {
  id: number;
}

export const useUserId = () => {
  const accessToken = getUserToken();
  if (accessToken) {
    try {
      const decodedToken = jwtDecode<AuthTokenPayload>(accessToken);
      return decodedToken?.id;
    } catch {
      removeUserToken();
    }
  }
  return null;
};
