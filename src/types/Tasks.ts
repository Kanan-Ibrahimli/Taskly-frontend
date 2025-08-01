export type TaskStatus = 'to-do' | 'in-progress' | 'in-review' | 'done';

export interface ITask {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
}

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
  taskID: string;
  onClose: () => void;
}

export interface IModalState {
  isOpen: boolean;
  taskId: string | null;
}
