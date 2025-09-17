import { toast } from 'react-toastify';

import type { IColumn } from '@/types/Columns';
import type { ITask } from '@/types/Tasks';
import { fetcher } from './api';

export const fetchUserTasks = async (
  userId: string,
  start: number,
  limit: number
) => {
  const response = await fetcher<void, ITask[]>(
    'GET',
    `tasks/?userId=${userId}&_start=${start}&_limit=${limit}`
  );
  return response;
};

export const fetchUserColumns = async (userId: string) => {
  const response = await fetcher<void, IColumn[]>(
    'GET',
    `columns/?userId=${userId}`
  );
  return response;
};

export const deleteUserTasks = async (taskId: string) => {
  await fetcher<void, void>('DELETE', `tasks/${taskId}`);
  toast.success('Task deleted successfully!');

  return taskId;
};
