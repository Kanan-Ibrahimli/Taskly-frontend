import { useEffect, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import { IoIosAdd } from 'react-icons/io';
import 'react-toastify/dist/ReactToastify.css';
import {
  DndContext,
  PointerSensor,
  useSensor,
  type DragEndEvent,
} from '@dnd-kit/core';

import { TaskColumn } from '@/components/tasks/TaskColumn';
import { LogoutButton } from '@/components/buttons/LogoutButton';
import { Button } from '@/components/buttons/Button';
import { MIN_DRAG_DISTANCE } from '@/constants/numbers';
import { ROUTES } from '@/constants/routes';
import { useUserId } from '@/hooks/useUserId';
import type { ITask } from '@/types/Tasks';
import type { IColumn } from '@/types/Columns';
import type { AppDispatch, RootState } from '@/redux/store';
import { updateTask } from '@/redux/slices/taskSlice';
import { addLocalColumn } from '@/redux/slices/boardSlice';
import { fetchColumns, updateColumn } from '@/redux/actions/columnActions';

import '@/styles/content.scss';

import logo from '@/assets/taskly.png';

const Content: FC = () => {
  const allColumns = useSelector((state: RootState) => state.columns.columns);
  const username = useSelector((state: RootState) => state.user.username);
  const dispatch = useDispatch<AppDispatch>();

  const orderedColumns = [...allColumns].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );

  const userId = useUserId();

  const handleCreateColumn = () => {
    if (!userId) return;
    dispatch(addLocalColumn({ title: '', userId }));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const draggedItemType = active.data.current?.type;

    if (draggedItemType === 'column') {
      const activeColumnId = active.id;
      const overColumnId = over.id;

      const draggedColumn = allColumns.find(
        (column) => column.id === activeColumnId
      );

      const droppedColumn = allColumns.find(
        (column) => column.id === overColumnId
      );

      if (
        !draggedColumn ||
        !droppedColumn ||
        draggedColumn.id === droppedColumn.id
      )
        return;

      dispatch(
        updateColumn({
          ...draggedColumn,
          order: droppedColumn.order,
        })
      );
      dispatch(
        updateColumn({
          ...droppedColumn,
          order: draggedColumn.order,
        })
      );
    }
    if (active.data.current?.type === 'task') {
      const newColumnId = over.id as IColumn['id'];

      let draggedTask: ITask | undefined;
      allColumns.forEach((column) => {
        const found = column.tasks?.find((task) => task.id === active.id);
        if (found) {
          draggedTask = found;
        }
      });

      if (!draggedTask) return;

      if (draggedTask.columnId !== newColumnId) {
        dispatch(
          updateTask({
            ...draggedTask,
            columnId: newColumnId,
          })
        );
      }
    }
  };

  const sensors = useSensor(PointerSensor, {
    activationConstraint: {
      distance: MIN_DRAG_DISTANCE,
    },
  });

  useEffect(() => {
    if (userId) {
      dispatch(fetchColumns());
    }
  }, [dispatch, userId]);

  return (
    <DndContext onDragEnd={handleDragEnd} sensors={[sensors]}>
      <main className="kanban-page">
        <header className="kanban-page__header">
          <div className="kanban-page__title">
            <img
              src={logo}
              alt="This is the logo of Taskly"
              className="kanban-page__logo"
            />
          </div>
          {username && (
            <p className="kanban-page__greeting">Hello, {username}</p>
          )}
          <LogoutButton />
        </header>

        <section className="kanban-page__actions">
          <Button
            type="button"
            className="kanban-page__create-column"
            aria-label="Create new column"
            label={<IoIosAdd size={36} aria-hidden="true" />}
            onClick={handleCreateColumn}
            data-testid="create-column-btn"
          />

          <Link to={ROUTES.TASKS} className="kanban-page__tasks-link">
            Click here to see All tasks
          </Link>
        </section>

        <section className="kanban-page__columns-wrapper">
          {orderedColumns.map((column) => (
            <TaskColumn
              key={column.id}
              id={column.id}
              status={column.title}
              tasks={column.tasks || []}
            />
          ))}
        </section>
        <ToastContainer position="bottom-right" autoClose={1000} />
      </main>
    </DndContext>
  );
};
export default Content;
