import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppRootState } from '@/types/reducer.types';
import { IQuestion, QuestionType } from '@/types/server.types';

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
    },
    addQuestion(state, action: PayloadAction<IQuestion>) {
      state.questions.push(action.payload)
    },
    removeQuestion(state, action: PayloadAction<number | null>) {
      action.payload ? state.questions.splice(action.payload, 1) : state.questions.pop()
    },
  },
});

export const { setCurrentType, addQuestion, removeQuestion } = app_slice.actions;
export default app_slice.reducer;
