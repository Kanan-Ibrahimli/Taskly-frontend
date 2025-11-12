import { toast } from 'react-toastify';
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { MESSAGES } from '@/constants/messages';
import { fetchUserTasks, deleteUserTasks } from '@/utils/queries';
import {
  INITIAL_PAGE_LIMIT,
  SUBSEQUENT_PAGE_LIMIT,
  TASKS_START_OFFSET,
} from '@/constants/numbers';
import type { UserId } from '@/types/User';

export const useTasks = (userId: UserId) => {
  const queryClient = useQueryClient();

  const tasksQuery = useInfiniteQuery({
    queryKey: ['tasks', userId],
    enabled: !!userId,
    initialPageParam: { start: TASKS_START_OFFSET, limit: INITIAL_PAGE_LIMIT },
    queryFn: ({ pageParam }) =>
      fetchUserTasks(pageParam.start, pageParam.limit),
    getNextPageParam: (lastPage, _allPages, lastPageParam) => {
      if (lastPage.length < lastPageParam.limit) return null;
      return {
        start: lastPageParam.start + lastPageParam.limit,
        limit: SUBSEQUENT_PAGE_LIMIT,
      };
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUserTasks,
    onSuccess: () => {
      if (userId)
        queryClient.invalidateQueries({ queryKey: ['tasks', userId] });
    },
    onError: () => {
      toast.error(MESSAGES.TASK_ERROR);
    },
  });

  return { tasksQuery, deleteMutation };
};
