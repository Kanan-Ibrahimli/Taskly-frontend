import { type CSSProperties, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { MdOutlineModeEdit } from 'react-icons/md';
import { useDraggable } from '@dnd-kit/core';

import { TaskModal } from '@/components/modal/TaskModal';
import type { ITaskCard } from '@/types/Tasks';
import { deleteTask } from '@/redux/slices/taskSlice';
import type { AppDispatch, RootState } from '@/redux/store';
import { closeModal, openModal } from '@/redux/slices/modalSlice';
import { Button } from '../buttons/Button';

import '@/styles/taskCard.scss';

export const TaskCard: FC<ITaskCard> = ({ task }) => {
  const dispatch: AppDispatch = useDispatch();
  const isModalOpen = useSelector((state: RootState) => state.modal);
  const modalTaskId = useSelector((state: RootState) => state.modal.taskId);

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
    data: {
      type: 'task',
      task,
    },
  });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : null;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deleteTask(task.id));
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(openModal(task.id));
  };

  const handleCloseModal = () => {
    dispatch(closeModal());
  };

  return (
    <div
      ref={setNodeRef}
      style={style as CSSProperties | undefined}
      {...attributes}
      {...listeners}
      data-no-dnd="true"
      className="task-card"
      role="group"
    >
      <p className="task-card__title" data-testid="task-title">
        {task.title}
      </p>

      <div className="task-card__actions">
        <Button
          type="button"
          className="task-card__button--edit"
          onClick={handleEdit}
          label={<MdOutlineModeEdit size={15} />}
          aria-label="Edit Task"
        />
        <Button
          type="button"
          className="task-card__button--delete"
          label={<RiDeleteBin6Line size={15} />}
          onClick={handleDelete}
          aria-label="Delete Task"
        />
      </div>

      {isModalOpen && modalTaskId === task.id && (
        <TaskModal task={task} onClose={handleCloseModal} />
      )}
    </div>
  );
};
