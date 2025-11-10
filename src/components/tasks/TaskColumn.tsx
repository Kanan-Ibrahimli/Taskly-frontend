import { useState, type FC, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { IoCloseSharp } from 'react-icons/io5';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { RiDeleteBackLine } from 'react-icons/ri';
import { IoIosAdd } from 'react-icons/io';

import { addTask } from '@/redux/slices/taskSlice';
import type { AppDispatch } from '@/redux/store';
import type { ITaskColumn } from '@/types/Tasks';
import { useUserId } from '@/hooks/useUserId';
import { deleteLocalColumn } from '@/redux/slices/boardSlice';
import { createColumn, deleteColumn } from '@/redux/actions/columnActions';
import { TaskCard } from './TaskCard';
import { TitleErrorMessage } from './TitleErrorMessage';
import { Button } from '../buttons/Button';

import '@/styles/taskColumn.scss';

export const TaskColumn: FC<ITaskColumn> = ({ id, status, tasks }) => {
  const dispatch: AppDispatch = useDispatch();
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [titleError, setTitleError] = useState(false);

  const userId = useUserId();

  const [isEditingTitle, setIsEditingTitle] = useState(status === '');
  const [columnTitle, setColumnTitle] = useState(status);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingTitle && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditingTitle]);

  const { setNodeRef: setDroppableRef } = useDroppable({
    id,
  });
  const {
    attributes,
    listeners,
    setNodeRef: setDraggableRef,
    transform,
  } = useDraggable({
    id,
    data: {
      type: 'column',
    },
  });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;

  const combinedRef = (node: HTMLElement | null) => {
    setDroppableRef(node);
    setDraggableRef(node);
  };

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) {
      setTitleError(true);
      return;
    }

    if (!userId) return;
    await dispatch(
      addTask({
        title: newTaskTitle,
        columnId: id,
        userId,
      })
    );

    setNewTaskTitle('');
    setIsAddingCard(false);
    setTitleError(false);
  };

  const handleStatusDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (status === '') {
      dispatch(deleteLocalColumn(id));
    } else {
      dispatch(deleteColumn(id));
    }
  };

  const createStatus = async () => {
    if (userId && columnTitle.trim()) {
      await dispatch(createColumn(columnTitle));
      dispatch(deleteLocalColumn(id));
      setIsEditingTitle(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (isEditingTitle) {
        createStatus();
      } else {
        handleAddTask();
      }
    }
  };

  return (
    <section
      className="task-column"
      ref={combinedRef}
      style={style}
      {...listeners}
      {...attributes}
      role="group"
    >
      <header className="task-column__header">
        {isEditingTitle ? (
          <>
            <input
              id="title-input"
              ref={inputRef}
              type="text"
              className="task-column__title-input"
              value={columnTitle}
              onChange={(e) => setColumnTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              data-testid="column-title-input"
              aria-label="Column Title"
            />
            <Button
              type="button"
              className="task-column__add-column-button"
              label={<IoIosAdd size={25} />}
              onClick={createStatus}
              data-testid="add-column-btn"
              aria-label="Add Column"
            />
          </>
        ) : (
          <h2 className="task-column__title" data-testid="column-title">
            {columnTitle} (
            <span className="task-column__task-count">{tasks.length}</span>)
          </h2>
        )}
        <Button
          type="button"
          label={<RiDeleteBackLine />}
          className="task-column__delete-button"
          onClick={handleStatusDelete}
          aria-label="Delete Status"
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
              placeholder="Enter a title"
              className="task-column__add-card-input"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              data-testid="card-title-input"
            />
            {titleError && <TitleErrorMessage />}
            <div className="task-column__add-card-actions">
              <Button
                type="button"
                onClick={handleAddTask}
                label="Add card"
                className="task-column__add-card-button--confirm"
                data-testid="add-card-confirm-btn"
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
                aria-label="Cancel Adding card"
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
              data-testid="add-card-btn"
            />
          </li>
        )}
      </ul>
    </section>
  );
};
