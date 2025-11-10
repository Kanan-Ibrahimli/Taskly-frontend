import { useEffect, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { ToastContainer } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import 'react-toastify/dist/ReactToastify.css';

import { Loading } from '@/components/commons/Loading';
import { TaskModal } from '@/components/modal/TaskModal';
import { TaskItem } from '@/components/tasks/TaskItem';
import { TaskEmptyState } from '@/components/tasks/TaskEmptyState';
import { TaskErrorState } from '@/components/tasks/TaskErrorState';
import { useUserId } from '@/hooks/useUserId';
import { useTasks } from '@/hooks/useTasks';
import { fetchColumns } from '@/redux/actions/columnActions';
import { openModal, closeModal } from '@/redux/slices/modalSlice';
import type { RootState, AppDispatch } from '@/redux/store';

const Tasks = () => {
  const dispatch: AppDispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.columns.columns);
  const { isOpen, taskId } = useSelector((state: RootState) => state.modal);
  const { ref, inView } = useInView();
  const queryClient = useQueryClient();

  const userId = useUserId();

  const { tasksQuery, deleteMutation } = useTasks(userId);
  const {
    data,
    isLoading,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = tasksQuery;

  const tasks = useMemo(() => (data?.pages ?? []).flat(), [data?.pages]);

  const getColumnName = (columnId: string) => {
    const column = columns?.find((col) => col.id === columnId);
    return column?.title;
  };

  const handleEdit = (id: string) => dispatch(openModal(id));
  const handleDelete = (id: string) => deleteMutation.mutate(id);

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

  if (isError) return <TaskErrorState />;

  if (tasks.length === 0) return <TaskEmptyState />;

  return (
    <div className="bg-gray-100 p-4">
      <h2 className="text-2xl font-semibold text-center mb-6">All Tasks</h2>
      <ul className="flex flex-col gap-4">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            getColumnName={getColumnName}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </ul>

      <div
        ref={ref}
        className="flex h-12 items-center justify-center text-gray-600 "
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
