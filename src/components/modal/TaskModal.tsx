import ReactDOM from 'react-dom';
import { type FC, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IoCloseSharp } from 'react-icons/io5';

import { getTaskById, updateTask } from '@/redux/taskSlice';
import type { AppDispatch, RootState } from '@/redux/store';
import '@/styles/taskModal.scss';
import type { ITaskModal, TaskStatus } from '@/types/Tasks';
import { TitleErrorMessage } from '@/components/tasks/TitleErrorMessage';
import { STATUSES } from '@/constants/taskStatuses';
import { Button } from '../buttons/Button';

export const TaskModal: FC<ITaskModal> = ({ taskID, onClose }) => {
  const dispatch: AppDispatch = useDispatch();
  const task = useSelector((state: RootState) => getTaskById(state, taskID));

  const [taskData, setTaskData] = useState(task);
  const [titleError, setTitleError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskData.title.trim()) {
      setTitleError(true);
      return;
    }
    dispatch(updateTask(taskData));

    onClose();
  };

  const handleChange = (field: string, value: string | TaskStatus) => {
    setTaskData((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return ReactDOM.createPortal(
    <div className="modal-overlay">
      <div
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="modal-content__title">Edit Task</h2>
        <Button
          type="button"
          onClick={onClose}
          label={<IoCloseSharp size={14} />}
          className="modal-content__close-button"
        />
        <form onSubmit={handleSubmit} className="modal-content__form">
          <div className="modal-content__form-group">
            <label htmlFor="title" className="modal-content__label">
              Title
              <input
                name="title"
                id="title"
                type="text"
                className="modal-content__input"
                value={taskData.title}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </label>
          </div>
          {titleError && <TitleErrorMessage />}

          <div className="modal-content__form-group">
            <label htmlFor="description" className="modal-content__label">
              Description (Optional)
              <textarea
                name="description"
                id="description"
                className="modal-content__textarea"
                value={taskData.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </label>
          </div>

          <div className="modal-content__form-group">
            <label htmlFor="status" className="modal-content__label">
              Status
              <select
                id="status"
                name="status"
                className="modal-content__select"
                value={taskData.status}
                onChange={(e) =>
                  handleChange('status', e.target.value as TaskStatus)
                }
              >
                {STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <Button
            type="submit"
            label="Save Changes"
            className="modal-content__submit-button"
          />
        </form>
      </div>
    </div>,
    document.getElementById('modal-root')!
  );
};
