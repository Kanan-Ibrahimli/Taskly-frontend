import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

import type { ITask, ITasksState, TaskStatus } from '@/types/Tasks';
import { fetcher } from '@/utils/fetcher';
import type { RootState } from './store';

const initialState: ITasksState = {
  tasks: [],
};

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (userId: string) => {
    const response = await fetcher('GET', `users/${userId}`);
    return response.tasks;
  }
);

export const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<ITask, 'id'>>) => {
      const newTask: ITask = {
        id: uuidv4(),
        ...action.payload,
      };
      state.tasks.push(newTask);
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    updateTask: (state, action: PayloadAction<ITask>) => {
      const index = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );
      state.tasks[index] = action.payload;
    },
    changeTaskStatus: (
      state,
      action: PayloadAction<{ id: string; status: TaskStatus }>
    ) => {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.tasks = action.payload;
    });
  },
});

export const getTaskById = (state: RootState, id: string): ITask =>
  state.tasks.tasks.find((task) => task.id === id)!;

export const { addTask, updateTask, deleteTask, changeTaskStatus } =
  taskSlice.actions;

export default taskSlice.reducer;
