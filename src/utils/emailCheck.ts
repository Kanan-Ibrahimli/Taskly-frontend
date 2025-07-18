import { fetcher } from './fetcher';

export const checkEmailUnique = async (email: string) => {
  const user = await fetcher('GET', `users?email=${email}`);
  return user.length === 0;
};
