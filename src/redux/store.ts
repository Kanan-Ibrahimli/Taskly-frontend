import { configureStore } from '@reduxjs/toolkit';

import tasksReducer from './taskSlice';
import modalReducer from './modalSlice';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    modal: modalReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
