import { type FC } from 'react';
import { useSelector } from 'react-redux';

import { LogoutButton } from '@/components/buttons/LogoutButton';
import type { RootState } from '@/redux/store';
import { TaskColumn } from '@/components/tasks/TaskColumn';
import '@/styles/content.scss';

const Content: FC = () => {
  const allTasks = useSelector((state: RootState) => state.tasks.tasks);

  const columns = ['to-do', 'in-progress', 'in-review', 'done'] as const;

  return (
    <main className="kanban-page">
      <header className="kanban-page__header">
        <h1 className="kanban-page__title">Tasks Page</h1>
        <LogoutButton />
      </header>

      <section className="kanban-page__columns-wrapper">
        {columns.map((status) => (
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
