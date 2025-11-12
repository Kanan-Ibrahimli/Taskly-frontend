import type { ITask } from './Tasks';

export interface IColumn {
  id: string;
  title: string;
  userId: string;
  order: number;
  tasks?: ITask[];
}

export type ColumnPreview = Omit<IColumn, 'id' | 'userId'>;

export interface IColumnState {
  columns: IColumn[];
}

export interface ColumnInput {
  title: string;
}
