import { useEffect, useState, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  DndContext,
  PointerSensor,
  useSensor,
  type DragEndEvent,
} from '@dnd-kit/core';
import { IoIosAdd } from 'react-icons/io';

import type { AppDispatch, RootState } from '@/redux/store';
import { TaskColumn } from '@/components/tasks/TaskColumn';
import { LogoutButton } from '@/components/buttons/LogoutButton';
import '@/styles/content.scss';
import logo from '@/assets/taskly.png';
import { fetchTasks, updateTask } from '@/redux/taskSlice';
import { useUserId } from '@/hooks/useUserId';
import type { ITask } from '@/types/Tasks';
import { MIN_DRAG_DISTANCE } from '@/constants/numbers';
import { createColumn, fetchColumns } from '@/redux/columnSlice';
import { Button } from '@/components/buttons/Button';
import type { IColumn } from '@/types/Columns';

const Content: FC = () => {
  const allTasks = useSelector((state: RootState) => state.tasks.tasks);
  const allColumns = useSelector((state: RootState) => state.columns.columns);
  const username = useSelector((state: RootState) => state.user.username);
  const dispatch = useDispatch<AppDispatch>();
  const userId = useUserId();

  const [newColumnTitle, setNewColumnTitle] = useState('');
  const [isCreatingColumn, setIsCreatingColumn] = useState(false);

  useEffect(() => {
    if (userId) {
      dispatch(fetchColumns(userId));
      dispatch(fetchTasks(userId));
    }
  }, [dispatch, userId]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const newColumnId = over.id as IColumn['id'];

    const draggedTask = allTasks.find((task) => task.id === active.id) as ITask;

    if (draggedTask.columnId !== newColumnId) {
      dispatch(
        updateTask({
          ...draggedTask,
          columnId: newColumnId,
        })
      );
    }
  };

  const handleCreateColumn = async () => {
    if (!newColumnTitle.trim() || !userId) {
      return;
    }
    await dispatch(
      createColumn({
        title: newColumnTitle,
        userId,
      })
    );

    setNewColumnTitle('');
    setIsCreatingColumn(false);
  };

  const sensors = useSensor(PointerSensor, {
    activationConstraint: {
      distance: MIN_DRAG_DISTANCE,
    },
  });

  return (
    <main className="kanban-page">
      <header className="kanban-page__header">
        <div className="kanban-page__title">
          <img
            src={logo}
            alt="This is the logo of Taskly"
            className="kanban-page__logo"
          />
        </div>
        {username && <p className="kanban-page__greeting">Hello, {username}</p>}
        <LogoutButton />
      </header>

      <section className="kanban-page__add-column">
        {isCreatingColumn ? (
          <div className="kanban-page__add-column-form">
            <input
              type="text"
              className="kanban-page__add-column-input"
              placeholder="Enter column title"
              value={newColumnTitle}
              onChange={(e) => setNewColumnTitle(e.target.value)}
            />
            <Button
              type="button"
              className="kanban-page__add-column-button"
              label={<IoIosAdd size={30} />}
              onClick={handleCreateColumn}
            />
          </div>
        ) : (
          <Button
            type="button"
            className="kanban-page__create-column"
            label={<IoIosAdd size={36} />}
            onClick={() => setIsCreatingColumn(true)}
          />
        )}
      </section>

      <section className="kanban-page__columns-wrapper">
        <DndContext onDragEnd={handleDragEnd} sensors={[sensors]}>
          {allColumns.map((column) => (
            <TaskColumn
              key={column.id}
              id={column.id}
              status={column.title}
              tasks={allTasks.filter((task) => task.columnId === column.id)}
            />
          ))}
        </DndContext>
      </section>
      <ToastContainer position="bottom-right" autoClose={2000} />
    </main>
  );
};
export default Content;
