import { fetcher } from './fetcher';

export const checkEmailUnique = async (email: string) => {
  const user = await fetcher('GET', `users?email=${email}`);
  return user.length === 0;
};

export const checkNameUnique = async (name: string) => {
  const user = await fetcher('GET', `users?name=${name}`);
  return user.length === 0;
};
