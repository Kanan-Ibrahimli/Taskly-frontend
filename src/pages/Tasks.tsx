import { useEffect, useMemo } from 'react';
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useDispatch, useSelector } from 'react-redux';

import { Button } from '@/components/buttons/Button';
import { Loading } from '@/components/commons/Loading';
import { TaskModal } from '@/components/modal/TaskModal';
import { useUserId } from '@/hooks/useUserId';
import {
  INITIAL_PAGE_LIMIT,
  SUBSEQUENT_PAGE_LIMIT,
  TASKS_START_OFFSET,
} from '@/constants/numbers';
import { fetchUserTasks, deleteUserTasks } from '@/utils/queries';
import { openModal, closeModal } from '@/redux/modalSlice';
import { fetchColumns } from '@/redux/columnSlice';
import type { RootState, AppDispatch } from '@/redux/store';

const Tasks = () => {
  const dispatch: AppDispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.columns.columns);

  const { isOpen, taskId } = useSelector((state: RootState) => state.modal);
  const { ref, inView } = useInView();
  const queryClient = useQueryClient();

  const userId = useUserId();

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ['tasks', userId],
      enabled: !!userId,
      initialPageParam: {
        start: TASKS_START_OFFSET,
        limit: INITIAL_PAGE_LIMIT,
      },
      queryFn: ({ pageParam }) =>
        fetchUserTasks(userId!, pageParam.start, pageParam.limit),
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
      if (userId) {
        queryClient.invalidateQueries({ queryKey: ['tasks', userId] });
      }
    },
  });

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const getColumnName = (columnId: string) => {
    const column = columns?.find((col) => col.id === columnId);
    return column?.title;
  };

  const tasks = useMemo(() => (data?.pages ?? []).flat(), [data?.pages]);

  const handleEdit = (id: string) => {
    dispatch(openModal(id));
  };

  const handleCloseModal = () => {
    dispatch(closeModal());
    if (userId) {
      queryClient.invalidateQueries({ queryKey: ['tasks', userId] });
    }
  };

  useEffect(() => {
    if (userId) {
      dispatch(fetchColumns(userId));
    }
  }, [dispatch, userId]);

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
              onClick={() => handleEdit(task.id)}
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

      {isOpen && (
        <TaskModal
          task={tasks.find((t) => t.id === taskId)!}
          onClose={handleCloseModal}
        />
      )}

      <ToastContainer position="bottom-right" autoClose={1000} />
    </div>
  );
};

export default Tasks;
