import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppRootState } from '@/types/reducer.types';
import { QuestionType } from '@/types/server.types';

const initialState: AppRootState = {
  questions: [],
  current_type: null
};

const app_slice = createSlice({
  initialState,
  name: 'app',
  reducers: {
    setCurrentType(state, action: PayloadAction<QuestionType>) {
      state.current_type = action.payload
    }
  },
});

export const { setCurrentType } = app_slice.actions;
export default app_slice.reducer;
