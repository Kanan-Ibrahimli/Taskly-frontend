import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

import type { INewTask, ITask, ITasksState } from '@/types/Tasks';
import { fetcher } from '@/utils/fetcher';

const initialState: ITasksState = {
  tasks: [],
};

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (userId: string) => {
    if (!userId) throw new Error('No userId found');
    const response = await fetcher('GET', `tasks/?userId=${userId}`);
    return response;
  }
);

export const addTask = createAsyncThunk(
  'tasks/addTask',
  async (taskData: INewTask) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
    };

    const response = await fetcher('POST', 'tasks', newTask);
    return response;
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId: string) => {
    await fetcher('DELETE', `tasks/${taskId}`);
    return taskId;
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (updatedTask: ITask) => {
    const { id, ...taskData } = updatedTask;
    const response = await fetcher('PATCH', `tasks/${id}`, taskData);
    return response;
  }
);

export const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.tasks = action.payload;
    });
    builder.addCase(addTask.fulfilled, (state, action) => {
      state.tasks.push(action.payload);
    });
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    });
    builder.addCase(updateTask.fulfilled, (state, action) => {
      const index = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );
      if (index >= 0) {
        state.tasks[index] = action.payload;
      }
    });
  },
});

export default taskSlice.reducer;
