export interface ITask {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  userId: number;
}

export type TaskPreview = Omit<ITask, 'id'>;

export interface ITasksState {
  tasks: ITask[];
}

export interface ITaskCard {
  task: ITask;
}

export interface ITaskColumn {
  status: string;
  id: string;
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

export interface ITaskItem {
  task: ITask;
  getColumnName: (columnId: string) => string | undefined;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}
