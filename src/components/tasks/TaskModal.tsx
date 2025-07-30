/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { useState, type FC } from 'react';
import { useDispatch } from 'react-redux';
import { IoCloseSharp } from 'react-icons/io5';

import { updateTask } from '@/redux/taskSlice';
import type { AppDispatch } from '@/redux/store';
import '@/styles/taskModal.scss';
import type { ITask, ITaskModal } from '@/types/Tasks';

export const TaskModal: FC<ITaskModal> = ({ task, onClose }) => {
  const dispatch: AppDispatch = useDispatch();

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [status, setStatus] = useState<ITask['status']>(task.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Title cannot be empty!');
      return;
    }

    const updatedTaskData: ITask = {
      id: task.id,
      title,
      description,
      status,
    };

    dispatch(updateTask(updatedTaskData));

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-content__title">Edit Task</h2>{' '}
        <button
          className="modal-content__close-button"
          onClick={onClose}
          type="button"
        >
          <IoCloseSharp />
        </button>
        <form onSubmit={handleSubmit} className="modal-content__form">
          <div className="modal-content__form-group">
            <label htmlFor="title" className="modal-content__label">
              Title
              <input
                name="title"
                id="title"
                type="text"
                className="modal-content__input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
          </div>

          <div className="modal-content__form-group">
            <label htmlFor="description" className="modal-content__label">
              Description (Optional)
              <textarea
                name="description"
                id="description"
                className="modal-content__textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
          </div>

          <div className="modal-content__form-group">
            <label htmlFor="status" className="modal-content__label">
              Status
              <select
                id="status"
                name="description"
                className="modal-content__select"
                value={status}
                onChange={(e) => setStatus(e.target.value as ITask['status'])}
              >
                <option value="to-do">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="in-review">In Review</option>
                <option value="done">Done</option>
              </select>
            </label>
          </div>

          <button type="submit" className="modal-content__submit-button">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};
