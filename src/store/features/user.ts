import { createSlice } from '@reduxjs/toolkit';

import type { Nullable } from '~/typings/utils';

export type User = {
  id: string;
  height: Nullable<number>;
  weight: Nullable<number>;
  gender: Nullable<number>;
  birth?: Nullable<number>;
  amount: Nullable<number>;
  level: Nullable<number>;
  targetWeight?: number;
  name: string;
  login?: string;
};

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
