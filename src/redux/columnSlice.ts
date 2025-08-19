import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';

import type { ColumnPreview, IColumn, IColumnState } from '@/types/Columns';
import { fetcher } from '@/utils/api';

const initialState: IColumnState = {
  columns: [],
};

export const fetchColumns = createAsyncThunk(
  'columns/fetchColumns',
  async (userId: string) => {
    const response = await fetcher<void, IColumn[]>(
      'GET',
      `columns/?userId=${userId}`
    );
    return response;
  }
);

export const createColumn = createAsyncThunk(
  'columns/createColumn',
  async (columnData: ColumnPreview) => {
    const newColumn = {
      id: uuidv4(),
      ...columnData,
    };
    const response = await fetcher<IColumn, IColumn>(
      'POST',
      'columns',
      newColumn
    );
    if (response) {
      toast.success('Column added successfully!');
    }
    return response;
  }
);

export const deleteColumn = createAsyncThunk(
  'columns/deleteColumn',
  async (columnId: string) => {
    await fetcher<void, void>('DELETE', `columns/${columnId}`);

    toast.success('Status deleted successfully!');
    return columnId;
  }
);

export const columnSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchColumns.fulfilled, (state, action) => {
      state.columns = action.payload;
    });
    builder.addCase(createColumn.fulfilled, (state, action) => {
      state.columns.push(action.payload);
    });
    builder.addCase(deleteColumn.fulfilled, (state, action) => {
      state.columns = state.columns.filter(
        (column) => column.id !== action.payload
      );
    });
  },
});

export default columnSlice.reducer;
