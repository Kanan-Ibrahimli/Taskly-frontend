import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';

import { fetcher } from '@/utils/api';
import { NOT_FOUND_INDEX } from '@/constants/numbers';
import { ACTION_TYPES } from '@/constants/actionTypes';
import type { ITask, ITasksState, TaskPreview } from '@/types/Tasks';
import { MESSAGES } from '@/constants/messages';

const initialState: ITasksState = {
  tasks: [],
};

export const fetchTasks = createAsyncThunk(
  ACTION_TYPES.FETCH_TASKS,
  async (userId: string) => {
    const response = await fetcher<void, ITask[]>(
      'GET',
      `tasks/?userId=${userId}`
    );
    return response;
  }
);

export const addTask = createAsyncThunk(
  ACTION_TYPES.ADD_TASK,
  async (taskData: TaskPreview) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
    };

    const response = await fetcher<ITask, ITask>('POST', 'tasks', newTask);
    if (response) {
      toast.success(MESSAGES.TASK_CREATE_SUCCESS);
    }
    return response;
  }
);

export const deleteTask = createAsyncThunk(
  ACTION_TYPES.DELETE_TASK,
  async (taskId: string) => {
    await fetcher<void, void>('DELETE', `tasks/${taskId}`);

    toast.success(MESSAGES.TASK_DELETE_SUCCESS);
    return taskId;
  }
);

export const updateTask = createAsyncThunk(
  ACTION_TYPES.UPDATE_TASK,
  async (updatedTask: ITask) => {
    const { id, ...taskData } = updatedTask;
    const response = await fetcher<TaskPreview, ITask>(
      'PUT',
      `tasks/${id}`,
      taskData
    );

    if (response) {
      toast.success(MESSAGES.TASK_EDIT_SUCCESS);
    }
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
      if (index !== NOT_FOUND_INDEX) {
        state.tasks[index] = action.payload;
      }
    });
  },
});

export default taskSlice.reducer;
