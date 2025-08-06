import { useEffect, type FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from '@/redux/store';
import { TaskColumn } from '@/components/tasks/TaskColumn';
import { LogoutButton } from '@/components/buttons/LogoutButton';
import { COLUMNS } from '@/constants/columns';
import '@/styles/content.scss';
import logo from '@/assets/taskly.png';
import { fetchTasks } from '@/redux/taskSlice';

const Content: FC = () => {
  const allTasks = useSelector((state: RootState) => state.tasks.tasks);
  const username = useSelector((state: RootState) => state.user.username);
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      dispatch(fetchTasks(userId));
    }
  }, [dispatch]);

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

      <section className="kanban-page__columns-wrapper">
        {COLUMNS.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={allTasks.filter((task) => task.status === status)}
          />
        ))}
      </section>
    </main>
  );
};
export default Content;
