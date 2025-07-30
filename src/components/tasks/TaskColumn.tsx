import { useState, type FC } from 'react';
import { useDispatch } from 'react-redux';

import { addTask } from '@/redux/taskSlice';
import type { AppDispatch } from '@/redux/store';
import type { ITaskColumn } from '@/types/Tasks';
import { TaskCard } from './TaskCard';
import '@/styles/taskColumn.scss';

export const TaskColumn: FC<ITaskColumn> = ({ status, tasks }) => {
  const dispatch: AppDispatch = useDispatch();
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      dispatch(
        addTask({
          title: newTaskTitle,
          status,
        })
      );
      setNewTaskTitle('');
      setIsAddingCard(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <section className="task-column">
      <header className="task-column__header">
        <h2 className="task-column__title">
          {status} (
          <span className="task-column__task-count">{tasks.length}</span>)
        </h2>
        <button type="button" className="task-column__options-button">
          ...
        </button>
      </header>

      <ul className="task-column__list">
        {tasks.map((task) => (
          <li key={task.id} className="task-column__list-item">
            <TaskCard task={task} />
          </li>
        ))}
        {isAddingCard ? (
          <li className="task-column__add-card-input-area">
            <input
              type="text"
              placeholder="Enter a title for this card..."
              className="task-column__add-card-input"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
            />
            <div className="task-column__add-card-actions">
              <button
                type="button"
                onClick={handleAddTask}
                className="task-column__add-card-button--confirm"
              >
                Add card
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAddingCard(false);
                  setNewTaskTitle('');
                }}
                className="task-column__add-card-button--cancel"
              >
                X
              </button>
            </div>
          </li>
        ) : (
          <li className="task-column__list-item task-column__list-item--add-card">
            <button
              type="button"
              onClick={() => setIsAddingCard(true)}
              className="task-column__add-card-button"
            >
              + Add a card
            </button>
          </li>
        )}
      </ul>
    </section>
  );
};
