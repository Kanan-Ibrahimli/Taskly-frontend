import { jwtDecode } from 'jwt-decode';

export const useUserId = () => {
  const accessToken = localStorage.getItem('accessToken');

  if (accessToken) {
    const decodedToken = jwtDecode(accessToken);
    return decodedToken?.sub;
  }

  return null;
};
