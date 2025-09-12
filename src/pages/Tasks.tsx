import { useEffect } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';

import { Button } from '@/components/buttons/Button';
import { useUserId } from '@/hooks/useUserId';
import { INITIAL_PAGE_LIMIT, SUBSEQUENT_PAGE_LIMIT } from '@/constants/numbers';
import type { ITask } from '@/types/Tasks';
import { fetchUserTasks, fetchUserColumns } from '@/utils/queries';

const Tasks = () => {
  const userId = useUserId();
  const { ref, inView } = useInView();

  const {
    data,
    isLoading: tasksLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ['tasks', userId],
    enabled: !!userId,
    initialPageParam: { page: 1, limit: INITIAL_PAGE_LIMIT },
    queryFn: ({ pageParam }) =>
      fetchUserTasks(userId!, pageParam.page, pageParam.limit),
    getNextPageParam: (
      lastPage: ITask[],
      _allPages: ITask[][],
      lastPageParam: { page: number; limit: number }
    ) => {
      if (lastPage.length < lastPageParam.limit) return null;
      return { page: lastPageParam.page + 1, limit: SUBSEQUENT_PAGE_LIMIT };
    },
  });

  const { data: columns, isLoading: columnsLoading } = useQuery({
    queryKey: ['columns'],
    queryFn: fetchUserColumns,
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const getColumnName = (columnId: string) => {
    const column = columns?.find((col) => col.id === columnId);
    return column?.title;
  };

  if (tasksLoading || columnsLoading) return <div>Loading ...</div>;

  return (
    <div className="bg-gray-100 p-4">
      <h2 className="text-2xl font-semibold text-center mb-6">All Tasks</h2>
      <ul className="flex flex-col gap-4">
        {data?.pages.map((page) =>
          page.map((task) => (
            <li
              key={task.id}
              className="flex items-center border rounded-md shadow-lg p-4"
            >
              <p className="font-medium text-lg flex-grow">{task.title}</p>
              <p className="text-gray-600 w-64">
                {getColumnName(task.columnId)}
              </p>

              <Button
                className="text-blue-500 hover:text-blue-700 cursor-pointer"
                type="button"
                label="Edit"
              />
              <Button
                className="text-red-500 hover:text-red-700 cursor-pointer ml-10"
                type="button"
                label="Delete"
              />
            </li>
          ))
        )}
      </ul>
      <div
        ref={ref}
        className="flex h-12 items-center justify-center text-gray-500 "
      >
        {isFetchingNextPage ? 'Loading more…' : 'Finished'}
      </div>
    </div>
  );
};

export default Tasks;
