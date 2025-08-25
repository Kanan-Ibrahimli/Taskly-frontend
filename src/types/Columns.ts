export interface IColumn {
  id: string;
  title: string;
  userId: string;
  order?: number;
}

export type ColumnPreview = Omit<IColumn, 'id' | 'order'>;

export interface IColumnState {
  columns: IColumn[];
}
