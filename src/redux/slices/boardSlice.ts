import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

import type { IColumn, IColumnState } from '@/types/Columns';
import { addTask, deleteTask, updateTask } from './taskSlice';
import {
  createColumn,
  deleteColumn,
  fetchColumns,
  updateColumn,
} from '../actions/columnActions';

const initialState: IColumnState = {
  columns: [],
};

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
      state.columns.push(action.payload);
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
        const existingColumn = state.columns[index];

        state.columns[index] = {
          ...existingColumn,
          ...action.payload,
        };
      }
    });
    builder.addCase(addTask.fulfilled, (state, action) => {
      const newTask = action.payload;
      const columnIndex = state.columns.findIndex(
        (col) => col.id === newTask.columnId
      );
      if (columnIndex !== -1) {
        const targetColumn = state.columns[columnIndex];

        targetColumn.tasks = targetColumn.tasks || [];

        targetColumn.tasks.push(newTask);
      }
    });
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      const taskIdToRemove = action.payload;

      state.columns = state.columns.map((column) => {
        if (!column.tasks) return column;

        const filteredTasks = column.tasks.filter(
          (task) => task.id !== taskIdToRemove
        );

        return {
          ...column,
          tasks: filteredTasks,
        };
      });
    });
    builder.addCase(updateTask.fulfilled, (state, action) => {
      const updatedTask = action.payload;

      state.columns = state.columns.map((column) => {
        if (!column.tasks) return column;

        const newTasks = column.tasks.filter((t) => t.id !== updatedTask.id);

        if (column.id === updatedTask.columnId) {
          newTasks.push(updatedTask);
        }

        return {
          ...column,
          tasks: newTasks,
        };
      });
    });
  },
});

export const { addLocalColumn, deleteLocalColumn } = columnSlice.actions;

export default columnSlice.reducer;
