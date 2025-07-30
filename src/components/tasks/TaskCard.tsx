import { useState, type FC } from 'react';
import { useDispatch } from 'react-redux';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { MdOutlineModeEdit } from 'react-icons/md';

import { deleteTask, updateTask } from '@/redux/taskSlice';
import type { AppDispatch } from '@/redux/store';
import type { ITaskCard } from '@/types/Tasks';
import { TaskModal } from './TaskModal';
import '@/styles/taskCard.scss';

export const TaskCard: FC<ITaskCard> = ({ task }) => {
  const dispatch: AppDispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editedTitle, setEditedTitle] = useState(task.title);
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();

    dispatch(deleteTask(task.id));
  };

  const handleCardClick = () => {
    setIsModalOpen(true);
  };

  const handleEdit = () => {
    if (editedTitle.trim() && editedTitle !== task.title) {
      dispatch(updateTask({ ...task, title: editedTitle }));
    } else {
      setEditedTitle(task.title);
    }
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEdit();
      e.currentTarget.blur();
    } else if (e.key === 'Escape') {
      setEditedTitle(task.title);
      setIsEditingTitle(false);
      e.currentTarget.blur();
    }
  };

  const handleEditButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditingTitle(true);
  };

  return (
    <button type="button" className="task-card" onClick={handleCardClick}>
      {isEditingTitle ? (
        <input
          type="text"
          className="task-card__edit-title-input"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleTitleKeyDown}
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus
        />
      ) : (
        <p className="task-card__title">{task.title}</p>
      )}

      <div className="task-card__actions">
        <button
          type="button"
          className="task-card__button--edit"
          onClick={handleEditButtonClick}
        >
          <MdOutlineModeEdit size={14} />
        </button>

        <button
          type="button"
          className="task-card__button--delete"
          onClick={handleDelete}
        >
          <RiDeleteBin6Line size={14} />
        </button>
      </div>

      {isModalOpen && (
        <TaskModal task={task} onClose={() => setIsModalOpen(false)} />
      )}
    </button>
  );
};
