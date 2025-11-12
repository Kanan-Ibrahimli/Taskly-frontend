import { createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

import { ACTION_TYPES } from '@/constants/actionTypes';
import { MESSAGES } from '@/constants/messages';
import type { ColumnInput, ColumnPreview, IColumn } from '@/types/Columns';
import { fetcher } from '@/utils/api';

export const fetchColumns = createAsyncThunk(
  ACTION_TYPES.FETCH_COLUMNS,
  async () => {
    const response = await fetcher<void, IColumn[]>('GET', 'columns');
    return response;
  }
);

export const createColumn = createAsyncThunk(
  ACTION_TYPES.CREATE_COLUMN,
  async (title: string) => {
    const response = await fetcher<ColumnInput, IColumn>('POST', 'columns', {
      title,
    });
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
    const { id, tasks, ...columnData } = updatedColumn;

    const response = await fetcher<ColumnPreview, IColumn>(
      'PUT',
      `columns/${id}`,
      {
        title: columnData.title,
        order: columnData.order,
      }
    );

    return response;
  }
);
