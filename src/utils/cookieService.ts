import Cookies from 'js-cookie';

export const setUserToken = (token: string) => {
  Cookies.set('accessToken', token);
};

export const getUserToken = () => Cookies.get('accessToken');

export const removeUserToken = () => {
  Cookies.remove('accessToken');
};
