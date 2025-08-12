import Cookies from 'js-cookie';

export const setUserToken = (token: string) => {
  Cookies.set('accessToken', token);
};

export const getUserToken = () => {
  const token = Cookies.get('accessToken');
  return token;
};

export const removeUserToken = () => {
  Cookies.remove('accessToken');
};
