import { useState, type FC } from 'react';
import { useDispatch } from 'react-redux';
import { IoCloseSharp } from 'react-icons/io5';

import { addTask } from '@/redux/taskSlice';
import type { AppDispatch } from '@/redux/store';
import type { ITaskColumn } from '@/types/Tasks';
import { fetcher } from '@/utils/fetcher';
import { TaskCard } from './TaskCard';
import '@/styles/taskColumn.scss';
import { TitleErrorMessage } from './TitleErrorMessage';
import { Button } from '../buttons/Button';

export const TaskColumn: FC<ITaskColumn> = ({ status, tasks }) => {
  const dispatch: AppDispatch = useDispatch();
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [titleError, setTitleError] = useState(false);

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) {
      setTitleError(true);
      return;
    }

    const userId = localStorage.getItem('userId');
    if (!userId) return;

    try {
      const user = await fetcher('GET', `users/${userId}`);

      dispatch(
        addTask({
          title: newTaskTitle,
          status,
        })
      );

      await fetcher('PATCH', `users/${userId}`, {
        tasks: [...(user.tasks || []), { title: newTaskTitle, status }],
      });

      setNewTaskTitle('');
      setIsAddingCard(false);
      setTitleError(false);
    } catch (err) {
      console.error('Failed to add task:', err);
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
        <Button
          type="button"
          label="..."
          className="task-column__options-button"
        />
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
            {titleError && <TitleErrorMessage />}
            <div className="task-column__add-card-actions">
              <Button
                type="button"
                onClick={handleAddTask}
                label="Add card"
                className="task-column__add-card-button--confirm"
              />
              <Button
                type="button"
                onClick={() => {
                  setIsAddingCard(false);
                  setNewTaskTitle('');
                  setTitleError(false);
                }}
                label={<IoCloseSharp size={14} />}
                className="task-column__add-card-button--cancel"
              />
            </div>
          </li>
        ) : (
          <li className="task-column__list-item task-column__list-item--add-card">
            <Button
              type="button"
              onClick={() => setIsAddingCard(true)}
              label="+ Add a card"
              className="task-column__add-card-button"
            />
          </li>
        )}
      </ul>
    </section>
  );
};
