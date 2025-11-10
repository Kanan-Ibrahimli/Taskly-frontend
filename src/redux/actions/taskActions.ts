import { createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

import { ACTION_TYPES } from '@/constants/actionTypes';
import { MESSAGES } from '@/constants/messages';
import type { ITask, TaskPreview } from '@/types/Tasks';
import { fetcher } from '@/utils/api';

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
    const response = await fetcher<TaskPreview, ITask>(
      'POST',
      'tasks',
      taskData
    );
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
