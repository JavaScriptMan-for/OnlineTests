import { IUser } from "./server.types";

export interface AppRootState {}
export interface AuthRootState {
    isAuth: boolean | null,
    user: IUser | null,
}