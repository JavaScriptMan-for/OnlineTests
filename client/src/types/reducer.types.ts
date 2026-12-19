import { IQuestion, IUser, QuestionType } from "./server.types";

export interface AppRootState {
    questions: IQuestion[],
    current_type: QuestionType | null
}
export interface AuthRootState {
    isAuth: boolean | null,
    user: IUser | null,
}