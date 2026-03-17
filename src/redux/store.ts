import { configureStore } from '@reduxjs/toolkit';

import userReducer from './userSlice';
import tasksReducer from './taskSlice';
import modalReducer from './modalSlice';
import columnReducer from './columnSlice';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    modal: modalReducer,
    user: userReducer,
    columns: columnReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
