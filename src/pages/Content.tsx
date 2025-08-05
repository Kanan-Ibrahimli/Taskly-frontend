import { type FC } from 'react';
import { useSelector } from 'react-redux';

import type { RootState } from '@/redux/store';
import { TaskColumn } from '@/components/tasks/TaskColumn';
import { LogoutButton } from '@/components/buttons/LogoutButton';
import { COLUMNS } from '@/constants/columns';
import '@/styles/content.scss';

const Content: FC = () => {
  const allTasks = useSelector((state: RootState) => state.tasks.tasks);
  const username = useSelector((state: RootState) => state.user.username);

  return (
    <main className="kanban-page">
      <header className="kanban-page__header">
        <h1 className="kanban-page__title">Tasks Page</h1>
        {username && (
          <h2 className="kanban-page__greeting">Hello, {username}</h2>
        )}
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
