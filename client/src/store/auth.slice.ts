import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthRootState } from '@/types/reducer.types';
import { IUser } from '@/types/server.types';

const initialState: AuthRootState = {
    isAuth: null,
    user: null,
};

const auth_slice = createSlice({
  initialState,
  name: 'auth',
  reducers: {
    setIsAuth(state, actions: PayloadAction<boolean>) {
        state.isAuth = actions.payload;
    },
    setUser(state, action: PayloadAction<IUser>) {
        state.user = action.payload
    },
  },
});

export const { setIsAuth, setUser } = auth_slice.actions;
export default auth_slice.reducer;
