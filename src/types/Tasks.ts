export type TaskStatus = 'to-do' | 'in-progress' | 'in-review' | 'done';

export interface ITask {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  userId: string;
}

export type TaskPreview = Omit<ITask, 'id'>;

export interface ITasksState {
  tasks: ITask[];
}

export interface ITaskCard {
  task: ITask;
}

export interface ITaskColumn {
  status: TaskStatus;
  tasks: ITask[];
}

export interface ITaskModal {
  task: ITask;
  onClose: () => void;
}

export interface IModalState {
  isOpen: boolean;
  taskId: string | null;
}
