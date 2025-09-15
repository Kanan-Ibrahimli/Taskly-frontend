import { useEffect, useState } from 'react';
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { Button } from '@/components/buttons/Button';
import { Loading } from '@/components/commons/Loading';
import { useUserId } from '@/hooks/useUserId';
import type { ITask } from '@/types/Tasks';
import {
  fetchUserTasks,
  fetchUserColumns,
  deleteUserTasks,
} from '@/utils/queries';
import { INITIAL_PAGE_LIMIT, SUBSEQUENT_PAGE_LIMIT } from '@/constants/numbers';

const Tasks = () => {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const { ref, inView } = useInView();
  const queryClient = useQueryClient();
  const userId = useUserId();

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
      lastPage,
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

  const isLoading = tasksLoading || columnsLoading;

  const deleteMutation = useMutation({
    mutationFn: deleteUserTasks,
    onSuccess: () => {
      if (userId) {
        queryClient.invalidateQueries({ queryKey: ['tasks', userId] });
      }
    },
  });

  const handleDelete = (taskId: string) => {
    deleteMutation.mutate(taskId);
  };

  const getColumnName = (columnId: string) => {
    const column = columns?.find((col) => col.id === columnId);
    return column?.title;
  };

  useEffect(() => {
    if (data?.pages) {
      const newTasks = data.pages[data.pages.length - 1];
      setTasks((prevTasks) => [
        ...prevTasks,
        ...newTasks.filter(
          (task) => !prevTasks.some((prevTask) => prevTask.id === task.id)
        ),
      ]);
    }
  }, [data?.pages]);

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  if (isLoading) return <Loading />;

  return (
    <div className="bg-gray-100 p-4">
      <h2 className="text-2xl font-semibold text-center mb-6">All Tasks</h2>
      <ul className="flex flex-col gap-4">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center border rounded-md shadow-lg p-4"
          >
            <p className="font-medium text-lg flex-grow">{task.title}</p>
            <p className="text-gray-600 w-64">{getColumnName(task.columnId)}</p>

            <Button
              className="text-blue-500 hover:text-blue-700 cursor-pointer"
              type="button"
              label="Edit"
            />
            <Button
              className="text-red-500 hover:text-red-700 cursor-pointer ml-10"
              type="button"
              label="Delete"
              onClick={() => handleDelete(task.id)}
            />
          </li>
        ))}
      </ul>
      <div
        ref={ref}
        className="flex h-12 items-center justify-center text-gray-500 "
      >
        {isFetchingNextPage ? 'Loading more…' : 'Finished'}
      </div>
      <ToastContainer position="bottom-right" autoClose={1000} />
    </div>
  );
};

export default Tasks;
