import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';

import { fetcher } from '@/utils/api';
import { ACTION_TYPES } from '@/constants/actionTypes';
import type { ColumnPreview, IColumn, IColumnState } from '@/types/Columns';
import { MESSAGES } from '@/constants/messages';

const initialState: IColumnState = {
  columns: [],
};

export const fetchColumns = createAsyncThunk(
  ACTION_TYPES.FETCH_COLUMNS,
  async (userId: string) => {
    const response = await fetcher<void, IColumn[]>(
      'GET',
      `columns/?userId=${userId}`
    );
    return response;
  }
);

export const createColumn = createAsyncThunk(
  ACTION_TYPES.CREATE_COLUMN,
  async (columnData: IColumn, thunkApi) => {
    const nextOrder = (thunkApi.getState() as any).columns.columns.length;

    const newColumn = {
      id: columnData.id,
      title: columnData.title,
      userId: columnData.userId,
      order: nextOrder,
    };

    const response = await fetcher<IColumn, IColumn>(
      'POST',
      'columns',
      newColumn
    );

    toast.success(MESSAGES.STATUS_CREATE_SUCCESS);

    return response;
  }
);

export const deleteColumn = createAsyncThunk(
  ACTION_TYPES.DELETE_COLUMN,
  async (columnId: string) => {
    await fetcher<void, void>('DELETE', `columns/${columnId}`);

    toast.success(MESSAGES.STATUS_DELETE_SUCCESS);
    return columnId;
  }
);

export const updateColumn = createAsyncThunk(
  ACTION_TYPES.UPDATE_COLUMN,
  async (updatedColumn: IColumn) => {
    const { id, ...columnData } = updatedColumn;
    const response = await fetcher<ColumnPreview, IColumn>(
      'PATCH',
      `columns/${id}`,
      columnData
    );

    return response;
  }
);

export const columnSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {
    addLocalColumn: (state, action) => {
      const { title, userId } = action.payload;
      const nextOrder = state.columns.length + 1;
      const newColumn: IColumn = {
        id: uuidv4(),
        title,
        userId,
        order: nextOrder,
      };
      state.columns.push(newColumn);
    },
    deleteLocalColumn: (state, action) => {
      state.columns = state.columns.filter(
        (column) => column.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchColumns.fulfilled, (state, action) => {
      state.columns = action.payload;
    });
    builder.addCase(createColumn.fulfilled, (state, action) => {
      const index = state.columns.findIndex(
        (column) => column.id === action.payload.id
      );
      if (index !== -1) {
        state.columns[index] = action.payload;
      }
    });
    builder.addCase(deleteColumn.fulfilled, (state, action) => {
      state.columns = state.columns.filter(
        (column) => column.id !== action.payload
      );
    });
    builder.addCase(updateColumn.fulfilled, (state, action) => {
      const index = state.columns.findIndex(
        (column) => column.id === action.payload.id
      );
      if (index !== -1) {
        state.columns[index] = action.payload;
      }
    });
  },
});

export const { addLocalColumn, deleteLocalColumn } = columnSlice.actions;

export default columnSlice.reducer;
