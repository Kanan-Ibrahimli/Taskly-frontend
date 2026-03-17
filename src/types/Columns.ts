export interface IColumn {
  id: string;
  title: string;
  userId: string;
  order?: number;
}

export interface IColumnsState {
  tasks: IColumn[];
}

export type ColumnPreview = Omit<IColumn, 'id' | 'order'>;

export interface IColumnState {
  columns: IColumn[];
}
