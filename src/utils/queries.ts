import type { IColumn } from '@/types/Columns';
import type { ITask } from '@/types/Tasks';
import { fetcher } from './api';

export const fetchUserTasks = async (
  userId: string,
  page: number,
  limit: number
) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetcher<void, ITask[]>(
    'GET',
    `tasks/?userId=${userId}&_page=${page}&_limit=${limit}`
  );
  return response;
};

export const fetchUserColumns = async () => {
  const response = await fetcher<void, IColumn[]>('GET', 'columns');
  return response;
};
