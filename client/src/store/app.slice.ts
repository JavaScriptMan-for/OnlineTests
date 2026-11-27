import { createSlice } from '@reduxjs/toolkit';
import { AppRootState } from '@/types/reducer.types';

const initialState: AppRootState = {};

const app_slice = createSlice({
  initialState,
  name: 'app',
  reducers: {},
});

export const {} = app_slice.actions;
export default app_slice.reducer;
