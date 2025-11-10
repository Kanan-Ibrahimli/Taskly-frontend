import { configureStore } from '@reduxjs/toolkit';

import userReducer from './slices/userSlice';
// import tasksReducer from './slices/taskSlice';
import modalReducer from './slices/modalSlice';
import columnReducer from './slices/boardSlice';

export const store = configureStore({
  reducer: {
    // tasks: tasksReducer,
    modal: modalReducer,
    user: userReducer,
    columns: columnReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
