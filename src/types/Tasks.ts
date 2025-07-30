export interface ITask {
  id: string;
  title: string;
  description?: string;
  status: 'to-do' | 'in-progress' | 'in-review' | 'done';
}

export interface ITasksState {
  tasks: ITask[];
}

export interface ITaskCard {
  task: ITask;
}

export interface ITaskColumn {
  status: ITask['status'];
  tasks: ITask[];
}

export interface ITaskModal {
  task: ITask;
  onClose: () => void;
}
