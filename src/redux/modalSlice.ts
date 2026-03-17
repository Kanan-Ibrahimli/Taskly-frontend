import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { IModalState } from '@/types/Tasks';

const initialState: IModalState = {
  isOpen: false,
  taskId: null,
};

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<string>) => {
      state.isOpen = true;
      state.taskId = action.payload;
    },
    closeModal: (state) => {
      state.isOpen = false;
      state.taskId = null;
    },
  },
});

export const { openModal, closeModal } = modalSlice.actions;

export default modalSlice.reducer;
