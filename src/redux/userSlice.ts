import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface IUser {
  username: string;
}

const initialState: IUser = {
  username: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
  },
});

export const { setUser } = userSlice.actions;

export default userSlice.reducer;
