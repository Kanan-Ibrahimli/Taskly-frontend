import { type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { MdOutlineModeEdit } from 'react-icons/md';

import { deleteTask } from '@/redux/taskSlice';
import type { AppDispatch, RootState } from '@/redux/store';
import type { ITaskCard } from '@/types/Tasks';
import { TaskModal } from '@/components/modal/TaskModal';
import { closeModal, openModal } from '@/redux/modalSlice';
import '@/styles/taskCard.scss';
import { Button } from '../buttons/Button';

export const TaskCard: FC<ITaskCard> = ({ task }) => {
  const dispatch: AppDispatch = useDispatch();
  const isModalOpen = useSelector((state: RootState) => state.modal);
  const modalTaskId = useSelector((state: RootState) => state.modal.taskId);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();

    dispatch(deleteTask(task.id));
  };

  const handleCardClick = () => {
    dispatch(openModal(task.id));
  };

  const handleEdit = () => {
    dispatch(openModal(task.id));
  };

  const handleCloseModal = () => {
    dispatch(closeModal());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleCardClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="task-card"
      onClick={handleCardClick}
    >
      <p className="task-card__title">{task.title}</p>

      <div className="task-card__actions">
        <Button
          type="button"
          onClick={handleEdit}
          label={<MdOutlineModeEdit size={14} />}
          className="task-card__button--edit"
        />
        <Button
          type="button"
          onClick={handleDelete}
          label={<RiDeleteBin6Line size={14} />}
          className="task-card__button--delete"
        />
      </div>

      {isModalOpen && modalTaskId === task.id && (
        <TaskModal taskID={task.id} onClose={handleCloseModal} />
      )}
    </div>
  );
};
