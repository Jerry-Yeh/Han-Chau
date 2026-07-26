import { createSlice } from '@reduxjs/toolkit';

import type { User } from '~/typings/user';

export type { User };

export interface UserState {
  user: User;
}

const initialState: UserState = {
  user: {
    id: '',
    height: null,
    weight: null,
    gender: null,
    amount: null,
    level: null,
    name: '',
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = { ...state.user, ...action.payload };
    },
    resetUser(state) {
      state.user = initialState.user;
    },
  },
});

export const { setUser, resetUser } = userSlice.actions;

export default userSlice.reducer;
