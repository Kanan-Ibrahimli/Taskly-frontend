export interface IColumn {
  id: string;
  title: string;
  userId: string;
}

export type ColumnPreview = Omit<IColumn, 'id'>;

export interface IColumnState {
  columns: IColumn[];
}
